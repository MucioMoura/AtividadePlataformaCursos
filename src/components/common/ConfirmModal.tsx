import React from 'react';

interface ConfirmModalProps {
  id: string;
  title: string;
  message: string;
  onConfirm: () => void;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({ id, title, message, onConfirm }) => {
  return (
    <div className="modal fade" id={id} tabIndex={-1}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow">
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title fw-bold">{title}</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div className="modal-body">
            <p className="text-muted">{message}</p>
          </div>
          <div className="modal-footer border-0">
            <button type="button" className="btn btn-light" data-bs-dismiss="modal">Cancelar</button>
            <button
              type="button"
              className="btn btn-danger"
              data-bs-dismiss="modal"
              onClick={onConfirm}
            >
              <i className="bi bi-trash me-1"></i>Excluir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
