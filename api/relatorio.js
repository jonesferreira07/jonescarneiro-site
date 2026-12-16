const core = require('../diag-core.js');
const { jsPDF } = require('jspdf');

module.exports = (req, res) => {
  try {
    const d = String((req.query && req.query.d) || '');
    if (!d || d.length > 4000) throw new Error('dados');
    const data = JSON.parse(Buffer.from(d.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8'));
    const ans = data.a;
    if (!Array.isArray(ans) || ans.length !== core.ALL.length || ans.some(v => ![0, 1, 2, 3].includes(v))) throw new Error('respostas');
    const nome = String(data.n || 'Seu diagnóstico').replace(/[<>]/g, '').slice(0, 60);
    const ramo = String(data.r || '').slice(0, 80);
    const doc = core.montarPDF(jsPDF, core.buildData(nome, ramo, ans));
    const buf = Buffer.from(doc.output('arraybuffer'));
    const fname = 'Diagnostico-' + (core.clean(nome.split(' ')[0]).normalize('NFD').replace(/[^A-Za-z0-9]/g, '') || 'Atendimento') + '.pdf';
    const inline = req.query && req.query.v === '1';
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', (inline ? 'inline' : 'attachment') + '; filename="' + fname + '"');
    res.setHeader('Cache-Control', 'private, max-age=3600');
    res.setHeader('X-Robots-Tag', 'noindex');
    res.status(200).send(buf);
  } catch (e) {
    res.status(400).setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send('<meta name="viewport" content="width=device-width"><p style="font-family:sans-serif;padding:24px">Não foi possível gerar o relatório. Volte e faça o diagnóstico de novo em <a href="https://jonescarneiro.com/diagnostico">jonescarneiro.com/diagnostico</a>.</p>');
  }
};
