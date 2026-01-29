const fs = require('fs').promises;
const path = require('path');

const REPORTS_DIR = path.join(__dirname, '../reports');

// Zorg dat reports directory bestaat
async function ensureReportsDir() {
  try {
    await fs.access(REPORTS_DIR);
  } catch {
    await fs.mkdir(REPORTS_DIR, { recursive: true });
  }
}

// Sla report op
exports.saveReport = async (report) => {
  try {
    await ensureReportsDir();
    
    const filename = `report-${report.id}.json`;
    const filepath = path.join(REPORTS_DIR, filename);
    
    await fs.writeFile(filepath, JSON.stringify(report, null, 2), 'utf-8');
    
    console.log(`💾 Report opgeslagen: ${filename}`);
    return filepath;
    
  } catch (error) {
    console.error('Error bij opslaan report:', error);
    throw new Error('Kan report niet opslaan: ' + error.message);
  }
};

// Haal specifiek report op
exports.getReport = async (reportId) => {
  try {
    const filename = `report-${reportId}.json`;
    const filepath = path.join(REPORTS_DIR, filename);
    
    const data = await fs.readFile(filepath, 'utf-8');
    return JSON.parse(data);
    
  } catch (error) {
    if (error.code === 'ENOENT') {
      return null; // Report niet gevonden
    }
    throw error;
  }
};

// Haal alle reports op
exports.getAllReports = async () => {
  try {
    await ensureReportsDir();
    
    const files = await fs.readdir(REPORTS_DIR);
    const reportFiles = files.filter(f => f.startsWith('report-') && f.endsWith('.json'));
    
    const reports = [];
    for (const file of reportFiles) {
      const filepath = path.join(REPORTS_DIR, file);
      const data = await fs.readFile(filepath, 'utf-8');
      reports.push(JSON.parse(data));
    }
    
    // Sorteer op timestamp (nieuwste eerst)
    reports.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    return reports;
    
  } catch (error) {
    console.error('Error bij ophalen reports:', error);
    return [];
  }
};

// Verwijder oud report
exports.deleteReport = async (reportId) => {
  try {
    const filename = `report-${reportId}.json`;
    const filepath = path.join(REPORTS_DIR, filename);
    
    await fs.unlink(filepath);
    console.log(`🗑️ Report verwijderd: ${filename}`);
    return true;
    
  } catch (error) {
    if (error.code === 'ENOENT') {
      return false; // Report bestond al niet
    }
    throw error;
  }
};