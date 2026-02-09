// backend/routes/config.js
const express = require('express');
const router = express.Router();
const db = require('../db');
const { encrypt } = require('../utils/crypto');
const { authenticate, isAdmin } = require('../middleware/auth');

/**
 * @route   GET /api/get-config
 * @desc    Get component configuration for a specific project
 * @access  Public (but requires a valid user token)
 * 
 * @query   projectId {string} - The ID of the project.
 * @query   componentType {string} - The type of the component.
 */
router.get('/get-config', authenticate, async (req, res) => {
  const { projectId, componentType } = req.query;

  if (!projectId || !componentType) {
    return res.status(400).json({ message: 'projectId and componentType are required query parameters.' });
  }

  try {
    const [rows] = await db.query(
      'SELECT encrypted_config FROM component_configs WHERE project_id = ? AND component_type = ?',
      [projectId, componentType]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Configuration not found.' });
    }

    res.json({
      projectId,
      componentType,
      encrypted_config: rows[0].encrypted_config
    });
  } catch (error) {
    console.error('Error fetching config:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

/**
 * @route   POST /api/admin/save-config
 * @desc    Save or update a component configuration
 * @access  Admin only
 * 
 * @body    projectId {string}
 * @body    componentType {string}
 * @body    configData {object} - The raw JSON configuration data.
 */
router.post('/admin/save-config', [authenticate, isAdmin], async (req, res) => {
  const { projectId, componentType, configData } = req.body;

  if (!projectId || !componentType || !configData) {
    return res.status(400).json({ message: 'projectId, componentType, and configData are required in the request body.' });
  }

  try {
    // Encrypt the configuration data before saving
    const encryptedConfig = encrypt(configData);

    // Use INSERT ... ON DUPLICATE KEY UPDATE to either create or update the record
    const sql = `
      INSERT INTO component_configs (project_id, component_type, encrypted_config)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE encrypted_config = VALUES(encrypted_config);
    `;

    await db.query(sql, [projectId, componentType, encryptedConfig]);

    res.status(200).json({ message: 'Configuration saved successfully.' });
  } catch (error) {
    console.error('Error saving config:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

module.exports = router;
