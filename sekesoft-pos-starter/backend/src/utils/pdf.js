import PDFDocument from 'pdfkit';
import fs from 'fs';

export const generateInvoicePDF = async ({ order, filepath, business = {} }) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 40 });
      const stream = fs.createWriteStream(filepath);
      doc.pipe(stream);

      doc.fontSize(18).text(business.name || 'SekeSoft POS', { align: 'center' });
      doc.moveDown(0.5);
      doc.fontSize(10).text(business.address || 'Adresë', { align: 'center' });
      doc.moveDown();

      doc.fontSize(12).text(`Fatura #${order._id}`);
      doc.text(`Data: ${new Date().toLocaleString()}`);
      doc.moveDown();

      doc.text('Artikujt:');
      doc.moveDown(0.5);
      order.items.forEach((it, idx) => {
        doc.text(`${idx+1}. ${it.name || it.product?.name} x${it.qty}  -  ${it.price.toFixed(2)} ALL`);
      });
      doc.moveDown();
      doc.text(`Totali: ${order.total.toFixed(2)} ALL`, { align: 'right' });

      doc.end();
      stream.on('finish', () => resolve(filepath));
      stream.on('error', reject);
    } catch (e) {
      reject(e);
    }
  });
};
