const fs = require('fs').promises;
const aiService = require('../services/aiService');
const reportService = require('../services/reportService');
const { calculateStats } = require('../utils/codeStats');

// Analyseer geüploade code
exports.analyzeCode = async (req, res) => {
  try {
    // Valideer upload
    if (!req.file) {
      return res.status(400).json({ 
        success: false,
        error: 'Geen bestand geüpload!' 
      });
    }

    // Lees code
    const codePath = req.file.path;
    const code = await fs.readFile(codePath, 'utf-8');
    const language = req.body.language || detectLanguage(req.file.originalname);

    console.log(`📝 Analyseren van ${req.file.originalname} (${language})...`);

    // AI Analyse
    const analysis = await aiService.analyzeCode(code, language);
    const improvedCode = await aiService.improveCode(code, analysis.feedback, language);
    const stats = calculateStats(code);

    // Maak report
    const report = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      filename: req.file.originalname,
      language: language,
      originalCode: code,
      analysis: analysis,
      improvedCode: improvedCode,
      stats: stats
    };

    // Sla report op
    await reportService.saveReport(report);

    // Cleanup uploaded file
    await fs.unlink(codePath);

    console.log(`✅ Analyse voltooid! Report ID: ${report.id}`);

    res.json({ 
      success: true, 
      reportId: report.id,
      report: report 
    });

  } catch (error) {
    console.error('❌ Error bij analyse:', error);
    
    // Cleanup bij error
    if (req.file) {
      try {
        await fs.unlink(req.file.path);
      } catch (unlinkError) {
        console.error('Error bij cleanup:', unlinkError);
      }
    }

    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
};

// Haal specifiek report op
exports.getReport = async (req, res) => {
  try {
    const report = await reportService.getReport(req.params.id);
    
    if (!report) {
      return res.status(404).json({ 
        success: false,
        error: 'Report niet gevonden' 
      });
    }

    // Als het een web request is, render de pagina
    if (req.accepts('html')) {
      return res.render('results', { report });
    }

    // Anders, stuur JSON
    res.json({ 
      success: true,
      report 
    });

  } catch (error) {
    console.error('Error bij ophalen report:', error);
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
};

// Haal alle reports op
exports.getAllReports = async (req, res) => {
  try {
    const reports = await reportService.getAllReports();
    res.json({ 
      success: true,
      count: reports.length,
      reports 
    });
  } catch (error) {
    console.error('Error bij ophalen reports:', error);
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
};

// Helper functie om taal te detecteren
function detectLanguage(filename) {
  const ext = filename.split('.').pop().toLowerCase();
  const languageMap = {
    'js': 'JavaScript',
    'jsx': 'JavaScript React',
    'ts': 'TypeScript',
    'tsx': 'TypeScript React',
    'py': 'Python',
    'java': 'Java',
    'cpp': 'C++',
    'c': 'C',
    'cs': 'C#',
    'php': 'PHP',
    'rb': 'Ruby',
    'go': 'Go'
  };
  
  return languageMap[ext] || 'Unknown';
}