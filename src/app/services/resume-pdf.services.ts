import { Injectable } from '@angular/core';
import { EXPERIENCE_DATA, PROFILE_DATA, PROJECTS_DATA, SKILLS_DATA } from '../data/portfolio.data';

@Injectable({ providedIn: 'root' })
export class ResumePdfService {
  async downloadResume(): Promise<void> {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });

    const marginX = 38;
    const marginTop = 34;
    const marginBottom = 30;
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const contentWidth = pageWidth - marginX * 2;
    let y = marginTop;

    const ensureSpace = (neededHeight: number) => {
      if (y + neededHeight > pageHeight - marginBottom) {
        doc.addPage();
        y = marginTop;
      }
    };

    const addSectionHeading = (title: string) => {
      ensureSpace(36);
      y += 4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(15, 23, 42);
      doc.text(title.toUpperCase(), marginX, y);
      y += 3.5;
      doc.setDrawColor(2, 132, 199);
      doc.setLineWidth(0.9);
      doc.line(marginX, y, pageWidth - marginX, y);
      y += 12;
    };

    // Header: Name
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(15, 23, 42);
    doc.text(PROFILE_DATA.name, marginX, y);
    y += 14;

    // Header Line 1: Location | Phone | Clickable Email
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    const contactPrefix = `${PROFILE_DATA.location}  |  ${PROFILE_DATA.phone}  |  `;
    doc.text(contactPrefix, marginX, y);

    const emailX = marginX + doc.getTextWidth(contactPrefix);
    doc.setTextColor(2, 132, 199);
    doc.textWithLink(PROFILE_DATA.email, emailX, y, {
      url: `mailto:${PROFILE_DATA.email}`,
    });
    y += 12;

    // Header Line 2: Clickable LinkedIn | GitHub | Live Portfolio
    let linkX = marginX;
    const headerLinks = [
      { label: PROFILE_DATA.portfolio.replace('https://', ''), url: PROFILE_DATA.portfolio },
      { label: PROFILE_DATA.github.replace('https://', ''), url: PROFILE_DATA.github },
      { label: PROJECTS_DATA[0].liveUrl.replace('https://', ''), url: PROJECTS_DATA[0].liveUrl },
    ];

    headerLinks.forEach((link, index) => {
      doc.setTextColor(2, 132, 199);
      doc.textWithLink(link.label, linkX, y, { url: link.url });
      linkX += doc.getTextWidth(link.label);

      if (index < headerLinks.length - 1) {
        const sep = '  |  ';
        doc.setTextColor(71, 85, 105);
        doc.text(sep, linkX, y);
        linkX += doc.getTextWidth(sep);
      }
    });
    y += 9;

    // Professional Summary
    addSectionHeading('Professional Summary');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(30, 41, 59);
    const summaryLines = doc.splitTextToSize(PROFILE_DATA.summary, contentWidth);
    doc.text(summaryLines, marginX, y);
    y += summaryLines.length * 11 + 3;

    // Technical Skills
    addSectionHeading('Technical Skills');
    doc.setFontSize(9);
    for (const group of SKILLS_DATA) {
      const label = `${group.category}: `;
      const skillNames = group.items.map((i) => i.name).join(', ');
      const fullLines = doc.splitTextToSize(label + skillNames, contentWidth);
      ensureSpace(fullLines.length * 11 + 2);

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.text(label, marginX, y);

      const labelWidth = doc.getTextWidth(label);
      const firstLineRest = fullLines[0].slice(label.length);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);
      doc.text(firstLineRest, marginX + labelWidth, y);

      for (let i = 1; i < fullLines.length; i++) {
        y += 11;
        doc.text(fullLines[i], marginX, y);
      }
      y += 12;
    }

    // Professional Experience
    addSectionHeading('Professional Experience');
    for (const exp of EXPERIENCE_DATA) {
      ensureSpace(34);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.8);
      doc.setTextColor(15, 23, 42);
      doc.text(`${exp.role} — ${exp.company}`, marginX, y);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(71, 85, 105);
      const meta = `${exp.period} | ${exp.location}`;
      doc.text(meta, pageWidth - marginX - doc.getTextWidth(meta), y);
      y += 11.5;

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.8);
      doc.setTextColor(2, 132, 199);
      doc.text(`Project: ${exp.project}`, marginX, y);
      y += 11.5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(30, 41, 59);
      for (const bullet of exp.achievements) {
        const bulletLines = doc.splitTextToSize(`•  ${bullet}`, contentWidth - 8);
        ensureSpace(bulletLines.length * 10.8 + 2);
        doc.text(bulletLines, marginX + 6, y);
        y += bulletLines.length * 10.8 + 1.5;
      }
      y += 3.5;
    }

    // Featured Project with Clickable Demo Link
    addSectionHeading('Key Project');
    const proj = PROJECTS_DATA[0];
    ensureSpace(32);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(15, 23, 42);
    const projTitlePrefix = `${proj.title} (`;
    doc.text(projTitlePrefix, marginX, y);

    const projUrlX = marginX + doc.getTextWidth(projTitlePrefix);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(2, 132, 199);
    doc.textWithLink(proj.liveUrl, projUrlX, y, { url: proj.liveUrl });

    const closingParenX = projUrlX + doc.getTextWidth(proj.liveUrl);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(')', closingParenX, y);
    y += 11.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(30, 41, 59);
    const projLines = doc.splitTextToSize(proj.description, contentWidth);
    doc.text(projLines, marginX, y);
    y += projLines.length * 10.8 + 3.5;

    // Education & Certification
    addSectionHeading('Education & Certification');
    ensureSpace(24);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(
      `${PROFILE_DATA.education.degree} in ${PROFILE_DATA.education.field} — ${PROFILE_DATA.education.institution}`,
      marginX,
      y,
    );

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(71, 85, 105);
    // const gradText = `Graduated: ${PROFILE_DATA.education.graduationYear}`;
    // doc.text(gradText, pageWidth - marginX - doc.getTextWidth(gradText), y);
    y += 11.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(30, 41, 59);
    doc.text(
      `Certification: ${PROFILE_DATA.certification.title} (${PROFILE_DATA.certification.details})`,
      marginX,
      y,
    );

    doc.save('Kumar_Sunny_Resume.pdf');
  }
}
