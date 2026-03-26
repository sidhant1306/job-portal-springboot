import React from 'react'
import { useNavigate } from 'react-router-dom';

export const GoToHome = () => {
  const navigate = useNavigate();
  return (
    <div style={{ marginBottom: 16 }}>
      <button
        className="btn btn--ghost btn--small"
        type="button"
        onClick={() => navigate('/')}
      >
        Back to home
      </button>
    </div>
  )
}
