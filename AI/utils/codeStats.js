// Bereken basis statistieken over code
exports.calculateStats = (code) => {
  const lines = code.split('\n');
  
  // Tel verschillende soorten regels
  let totalLines = lines.length;
  let codeLines = 0;
  let commentLines = 0;
  let blankLines = 0;
  
  lines.forEach(line => {
    const trimmed = line.trim();
    
    if (trimmed === '') {
      blankLines++;
    } else if (trimmed.startsWith('//') || trimmed.startsWith('#') || 
               trimmed.startsWith('/*') || trimmed.startsWith('*')) {
      commentLines++;
    } else {
      codeLines++;
    }
  });
  
  // Tel functies (simpele benadering)
  const functionMatches = code.match(/function\s+\w+|=>\s*{|def\s+\w+|public\s+\w+\s+\w+\(/g);
  const functionCount = functionMatches ? functionMatches.length : 0;
  
  // Tel variabelen (simpele benadering)
  const varMatches = code.match(/\b(var|let|const|int|String|double|float)\s+\w+/g);
  const variableCount = varMatches ? varMatches.length : 0;
  
  // Bereken complexiteit (simpele benadering)
  const complexityKeywords = code.match(/\b(if|else|for|while|switch|case|catch)\b/g);
  const cyclomaticComplexity = complexityKeywords ? complexityKeywords.length + 1 : 1;
  
  // Bereken comment ratio
  const commentRatio = totalLines > 0 ? ((commentLines / totalLines) * 100).toFixed(1) : 0;
  
  return {
    totalLines,
    codeLines,
    commentLines,
    blankLines,
    functionCount,
    variableCount,
    cyclomaticComplexity,
    commentRatio: parseFloat(commentRatio),
    averageLineLength: codeLines > 0 ? Math.round(code.length / codeLines) : 0
  };
};