import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle } from 'docx';
import { saveAs } from 'file-saver';

/**
 * Export resume data to DOCX format
 */
export async function exportToDocx(resume, filename = 'resume.docx') {
  const { personalInfo, education, experience, skills, projects, certifications } = resume;

  const children = [];

  // Name
  if (personalInfo.name) {
    children.push(new Paragraph({ children: [new TextRun({ text: personalInfo.name, bold: true, size: 32, font: 'Calibri' })], alignment: AlignmentType.CENTER, spacing: { after: 100 } }));
  }

  // Contact line
  const contact = [personalInfo.email, personalInfo.phone, personalInfo.location].filter(Boolean).join(' | ');
  if (contact) {
    children.push(new Paragraph({ children: [new TextRun({ text: contact, size: 20, font: 'Calibri', color: '666666' })], alignment: AlignmentType.CENTER, spacing: { after: 200 } }));
  }

  // Links
  const links = [personalInfo.linkedin, personalInfo.github, personalInfo.website].filter(Boolean).join(' | ');
  if (links) {
    children.push(new Paragraph({ children: [new TextRun({ text: links, size: 18, font: 'Calibri', color: '4f46e5' })], alignment: AlignmentType.CENTER, spacing: { after: 300 } }));
  }

  const addSectionHeader = (title) => {
    children.push(new Paragraph({ children: [new TextRun({ text: title.toUpperCase(), bold: true, size: 24, font: 'Calibri', color: '1e293b' })], heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 100 }, border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: 'e2e8f0' } } }));
  };

  // Summary
  if (personalInfo.summary) {
    addSectionHeader('Professional Summary');
    children.push(new Paragraph({ children: [new TextRun({ text: personalInfo.summary, size: 21, font: 'Calibri' })], spacing: { after: 200 } }));
  }

  // Experience
  if (experience?.length > 0) {
    addSectionHeader('Experience');
    experience.forEach(exp => {
      children.push(new Paragraph({ children: [new TextRun({ text: exp.position, bold: true, size: 22, font: 'Calibri' }), new TextRun({ text: ` at ${exp.company}`, size: 22, font: 'Calibri' })], spacing: { before: 150 } }));
      children.push(new Paragraph({ children: [new TextRun({ text: `${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}`, size: 18, font: 'Calibri', color: '64748b', italics: true })], spacing: { after: 80 } }));
      (exp.bullets || []).forEach(b => {
        if (b.trim()) children.push(new Paragraph({ children: [new TextRun({ text: b, size: 21, font: 'Calibri' })], bullet: { level: 0 }, spacing: { after: 40 } }));
      });
    });
  }

  // Education
  if (education?.length > 0) {
    addSectionHeader('Education');
    education.forEach(edu => {
      children.push(new Paragraph({ children: [new TextRun({ text: `${edu.degree} in ${edu.field}`, bold: true, size: 22, font: 'Calibri' })], spacing: { before: 100 } }));
      children.push(new Paragraph({ children: [new TextRun({ text: `${edu.institution} | ${edu.startDate} - ${edu.endDate}${edu.gpa ? ' | GPA: ' + edu.gpa : ''}`, size: 20, font: 'Calibri', color: '64748b' })], spacing: { after: 100 } }));
    });
  }

  // Skills
  if (skills?.length > 0) {
    addSectionHeader('Skills');
    children.push(new Paragraph({ children: [new TextRun({ text: skills.join(' • '), size: 21, font: 'Calibri' })], spacing: { after: 200 } }));
  }

  // Projects
  if (projects?.length > 0) {
    addSectionHeader('Projects');
    projects.forEach(p => {
      children.push(new Paragraph({ children: [new TextRun({ text: p.name, bold: true, size: 22, font: 'Calibri' })], spacing: { before: 100 } }));
      if (p.description) children.push(new Paragraph({ children: [new TextRun({ text: p.description, size: 21, font: 'Calibri' })], spacing: { after: 40 } }));
      if (p.technologies?.length > 0) children.push(new Paragraph({ children: [new TextRun({ text: `Technologies: ${p.technologies.join(', ')}`, size: 18, font: 'Calibri', color: '64748b', italics: true })], spacing: { after: 100 } }));
    });
  }

  // Certifications
  if (certifications?.length > 0) {
    addSectionHeader('Certifications');
    certifications.forEach(c => {
      children.push(new Paragraph({ children: [new TextRun({ text: `${c.name}`, bold: true, size: 21, font: 'Calibri' }), new TextRun({ text: ` — ${c.issuer} (${c.date})`, size: 20, font: 'Calibri', color: '64748b' })], spacing: { after: 60 } }));
    });
  }

  const doc = new Document({ sections: [{ children }] });
  const blob = await Packer.toBlob(doc);
  saveAs(blob, filename);
}
