const express = require('express');
const router = express.Router();
const supabase = require('./supabase');

// --- HABITS ---
router.get('/habits', async (req, res) => {
  const { data, error } = await supabase.from('habits').select('*');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

router.post('/habits', async (req, res) => {
  const { title } = req.body;
  const { data, error } = await supabase.from('habits').insert([{ title }]).select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data[0]);
});

// --- JOURNAL ---
router.get('/journal', async (req, res) => {
  const { data, error } = await supabase.from('journal_entries').select('*');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

router.post('/journal', async (req, res) => {
  const { textEncrypted, mood } = req.body;
  const { data, error } = await supabase
    .from('journal_entries')
    .insert([{ text_encrypted: textEncrypted, mood }])
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data[0]);
});

module.exports = router;