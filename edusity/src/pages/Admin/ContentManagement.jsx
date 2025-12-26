import React, { useEffect, useState } from 'react';
import { getAllContent, updateContent, toggleContentVisibility } from '../../services/contentService';

const ContentManagement = () => {
  const [content, setContent] = useState({});
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await getAllContent();
      setContent(response.data || {});
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setEditValue(typeof item.value === 'string' ? item.value : JSON.stringify(item.value));
  };

  const handleSave = async (itemId) => {
    try {
      await updateContent(itemId, { value: editValue });
      setEditingId(null);
      fetchContent();
    } catch (error) {
      alert('Error updating content');
    }
  };

  const handleToggleVisibility = async (itemId) => {
    try {
      await toggleContentVisibility(itemId);
      fetchContent();
    } catch (error) {
      alert('Error toggling visibility');
    }
  };

  if (loading) return <div className="loading">Loading content...</div>;

  return (
    <div>
      <div className="content-header">
        <h1>Website Content Management</h1>
        <p>Manage dynamic website content</p>
      </div>

      <div className="data-table">
        {Object.entries(content).map(([page, sections]) => (
          <div key={page} style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '20px', textTransform: 'capitalize' }}>
              {page} Page
            </h2>
            
            {Object.entries(sections).map(([section, items]) => (
              <div key={section} style={{ marginBottom: '30px' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '15px', color: '#666' }}>
                  {section}
                </h3>
                
                <table>
                  <thead>
                    <tr>
                      <th>Key</th>
                      <th>Type</th>
                      <th>Value</th>
                      <th>Visible</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr key={item._id}>
                        <td>{item.key}</td>
                        <td>{item.type}</td>
                        <td>
                          {editingId === item._id ? (
                            <input
                              type="text"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              style={{ width: '100%', padding: '8px' }}
                            />
                          ) : (
                            <span>{String(item.value).substring(0, 50)}...</span>
                          )}
                        </td>
                        <td>
                          <span className={`badge ${item.isVisible ? 'active' : 'inactive'}`}>
                            {item.isVisible ? 'Yes' : 'No'}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            {editingId === item._id ? (
                              <>
                                <button
                                  className="btn btn-success"
                                  onClick={() => handleSave(item._id)}
                                >
                                  Save
                                </button>
                                <button
                                  className="btn btn-secondary"
                                  onClick={() => setEditingId(null)}
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  className="btn btn-primary"
                                  onClick={() => handleEdit(item)}
                                >
                                  Edit
                                </button>
                                <button
                                  className="btn btn-secondary"
                                  onClick={() => handleToggleVisibility(item._id)}
                                >
                                  Toggle
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentManagement;
