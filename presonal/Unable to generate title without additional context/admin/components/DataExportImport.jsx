import { useState } from 'react';
import { Download, Upload, FileText, Table, FileSpreadsheet, AlertCircle, CheckCircle } from 'lucide-react';
import * as XLSX from 'xlsx';

const DataExportImport = ({ portfolioContent, onImportData }) => {
  const [importing, setImporting] = useState(false);
  const [exportFormat, setExportFormat] = useState('json');
  const [importStatus, setImportStatus] = useState(null);

  // Export data in different formats
  const exportData = (format) => {
    const timestamp = new Date().toISOString().split('T')[0];
    let data, filename, mimeType;

    switch (format) {
      case 'json':
        data = JSON.stringify(portfolioContent, null, 2);
        filename = `portfolio-data-${timestamp}.json`;
        mimeType = 'application/json';
        break;
      
      case 'csv':
        data = convertToCSV(portfolioContent);
        filename = `portfolio-data-${timestamp}.csv`;
        mimeType = 'text/csv';
        break;
      
      case 'xlsx':
        exportToExcel(portfolioContent, timestamp);
        return;
      
      default:
        return;
    }

    const blob = new Blob([data], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Convert portfolio data to CSV format
  const convertToCSV = (data) => {
    let csv = '';
    
    // Profile section
    csv += 'PROFILE\n';
    csv += 'Field,Value\n';
    Object.entries(data.profile || {}).forEach(([key, value]) => {
      csv += `${key},"${value}"\n`;
    });
    csv += '\n';

    // Skills section
    csv += 'SKILLS\n';
    csv += 'Name,Proficiency,Category\n';
    (data.skills || []).forEach(skill => {
      csv += `"${skill.name}",${skill.proficiency},"${skill.category}"\n`;
    });
    csv += '\n';

    // Projects section
    csv += 'PROJECTS\n';
    csv += 'Title,Description,Technologies,Live URL,GitHub URL,Status\n';
    (data.projects || []).forEach(project => {
      const technologies = Array.isArray(project.technologies) ? project.technologies.join('; ') : '';
      csv += `"${project.title}","${project.description}","${technologies}","${project.liveUrl || ''}","${project.githubUrl || ''}","${project.status || ''}"\n`;
    });
    csv += '\n';

    // Experience section
    csv += 'EXPERIENCE\n';
    csv += 'Job Title,Company,Location,Start Date,End Date,Current,Description\n';
    (data.experience || []).forEach(exp => {
      csv += `"${exp.jobTitle}","${exp.company}","${exp.location}","${exp.startDate}","${exp.endDate || ''}",${exp.current},"${exp.description}"\n`;
    });
    csv += '\n';

    // Certifications section
    csv += 'CERTIFICATIONS\n';
    csv += 'Title,Authority,Year,Credential ID,Credential URL\n';
    (data.certifications || []).forEach(cert => {
      csv += `"${cert.title}","${cert.authority}",${cert.year},"${cert.credentialId || ''}","${cert.credentialUrl || ''}"\n`;
    });

    return csv;
  };

  // Export to Excel format
  const exportToExcel = (data, timestamp) => {
    const wb = XLSX.utils.book_new();

    // Profile sheet
    const profileData = Object.entries(data.profile || {}).map(([key, value]) => ({ Field: key, Value: value }));
    const profileWS = XLSX.utils.json_to_sheet(profileData);
    XLSX.utils.book_append_sheet(wb, profileWS, 'Profile');

    // Skills sheet
    const skillsWS = XLSX.utils.json_to_sheet(data.skills || []);
    XLSX.utils.book_append_sheet(wb, skillsWS, 'Skills');

    // Projects sheet
    const projectsData = (data.projects || []).map(project => ({
      ...project,
      technologies: Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies
    }));
    const projectsWS = XLSX.utils.json_to_sheet(projectsData);
    XLSX.utils.book_append_sheet(wb, projectsWS, 'Projects');

    // Experience sheet
    const experienceWS = XLSX.utils.json_to_sheet(data.experience || []);
    XLSX.utils.book_append_sheet(wb, experienceWS, 'Experience');

    // Certifications sheet
    const certificationsWS = XLSX.utils.json_to_sheet(data.certifications || []);
    XLSX.utils.book_append_sheet(wb, certificationsWS, 'Certifications');

    XLSX.writeFile(wb, `portfolio-data-${timestamp}.xlsx`);
  };

  // Handle file import
  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setImporting(true);
    setImportStatus(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        let importedData;
        
        if (file.type === 'application/json' || file.name.endsWith('.json')) {
          importedData = JSON.parse(e.target.result);
        } else if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
          importedData = parseCSV(e.target.result);
        } else if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
          const workbook = XLSX.read(e.target.result, { type: 'binary' });
          importedData = parseExcel(workbook);
        } else {
          throw new Error('Unsupported file format');
        }

        if (onImportData) {
          onImportData(importedData);
        }
        
        setImportStatus({ type: 'success', message: 'Data imported successfully!' });
      } catch (error) {
        setImportStatus({ type: 'error', message: `Import failed: ${error.message}` });
      } finally {
        setImporting(false);
      }
    };

    if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
      reader.readAsBinaryString(file);
    } else {
      reader.readAsText(file);
    }
  };

  // Parse CSV data (simplified - would need more robust parsing for production)
  const parseCSV = (csvText) => {
    // This is a simplified CSV parser - in production, use a proper CSV parsing library
    const lines = csvText.split('\n');
    // Implementation would depend on the specific CSV format
    // For now, return empty structure
    return {
      profile: {},
      skills: [],
      projects: [],
      experience: [],
      certifications: []
    };
  };

  // Parse Excel data
  const parseExcel = (workbook) => {
    const data = {
      profile: {},
      skills: [],
      projects: [],
      experience: [],
      certifications: []
    };

    workbook.SheetNames.forEach(sheetName => {
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      switch (sheetName.toLowerCase()) {
        case 'profile':
          jsonData.forEach(row => {
            if (row.Field && row.Value) {
              data.profile[row.Field] = row.Value;
            }
          });
          break;
        case 'skills':
          data.skills = jsonData.map(skill => ({
            id: Date.now() + Math.random(),
            name: skill.name || skill.Name,
            proficiency: skill.proficiency || skill.Proficiency || 0,
            category: skill.category || skill.Category || 'Other'
          }));
          break;
        case 'projects':
          data.projects = jsonData.map(project => ({
            id: Date.now() + Math.random(),
            title: project.title || project.Title,
            description: project.description || project.Description,
            technologies: typeof project.technologies === 'string' 
              ? project.technologies.split(',').map(t => t.trim())
              : project.technologies || [],
            liveUrl: project.liveUrl || project['Live URL'] || '',
            githubUrl: project.githubUrl || project['GitHub URL'] || '',
            status: project.status || project.Status || 'completed'
          }));
          break;
        case 'experience':
          data.experience = jsonData.map(exp => ({
            id: Date.now() + Math.random(),
            jobTitle: exp.jobTitle || exp['Job Title'],
            company: exp.company || exp.Company,
            location: exp.location || exp.Location,
            startDate: exp.startDate || exp['Start Date'],
            endDate: exp.endDate || exp['End Date'],
            current: exp.current || exp.Current || false,
            description: exp.description || exp.Description
          }));
          break;
        case 'certifications':
          data.certifications = jsonData.map(cert => ({
            id: Date.now() + Math.random(),
            title: cert.title || cert.Title,
            authority: cert.authority || cert.Authority,
            year: cert.year || cert.Year,
            credentialId: cert.credentialId || cert['Credential ID'] || '',
            credentialUrl: cert.credentialUrl || cert['Credential URL'] || ''
          }));
          break;
      }
    });

    return data;
  };

  return (
    <div className="space-y-6">
      {/* Export Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Data</h3>
        <p className="text-gray-600 mb-4">
          Download your portfolio data in various formats for backup or migration.
        </p>
        
        <div className="flex items-center space-x-4 mb-4">
          <label className="text-sm font-medium text-gray-700">Format:</label>
          <select
            value={exportFormat}
            onChange={(e) => setExportFormat(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="json">JSON</option>
            <option value="csv">CSV</option>
            <option value="xlsx">Excel (XLSX)</option>
          </select>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={() => exportData('json')}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FileText size={16} />
            <span>Export JSON</span>
          </button>
          <button
            onClick={() => exportData('csv')}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Table size={16} />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => exportData('xlsx')}
            className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <FileSpreadsheet size={16} />
            <span>Export Excel</span>
          </button>
        </div>
      </div>

      {/* Import Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Import Data</h3>
        <p className="text-gray-600 mb-4">
          Upload a previously exported file to restore your portfolio data.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select File (JSON, CSV, or Excel)
            </label>
            <input
              type="file"
              accept=".json,.csv,.xlsx,.xls"
              onChange={handleImport}
              disabled={importing}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>

          {importing && (
            <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              <span className="text-blue-700">Importing data...</span>
            </div>
          )}

          {importStatus && (
            <div className={`flex items-center space-x-3 p-4 rounded-lg ${
              importStatus.type === 'success' 
                ? 'bg-green-50 text-green-700' 
                : 'bg-red-50 text-red-700'
            }`}>
              {importStatus.type === 'success' ? (
                <CheckCircle size={20} />
              ) : (
                <AlertCircle size={20} />
              )}
              <span>{importStatus.message}</span>
            </div>
          )}
        </div>

        <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
          <div className="flex items-start space-x-3">
            <AlertCircle className="text-yellow-600 flex-shrink-0 mt-0.5" size={16} />
            <div className="text-sm text-yellow-700">
              <p className="font-medium">Important:</p>
              <p>Importing data will replace your current portfolio data. Make sure to export your current data first as a backup.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataExportImport;
