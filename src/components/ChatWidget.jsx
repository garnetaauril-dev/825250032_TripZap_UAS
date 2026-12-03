import { useRef } from "react";
import { Modal } from "bootstrap";

// Tombol chat di sisi kiri layar. Saat diklik, tampil modal Bootstrap berisi form pesan.
export default function ChatWidget() {
  const modalRef = useRef(null);
  const formRef = useRef(null);

  const kirimPesan = (e) => {
    e.preventDefault();
    const modal = Modal.getOrCreateInstance(modalRef.current);
    modal.hide();
    formRef.current.reset();
    alert("Terima kasih, pesan Anda sudah terkirim!");
  };

  return (
    <>
      <div className="chat">
        <button
          className="chat-fab"
          type="button"
          data-bs-toggle="modal"
          data-bs-target="#modalChat"
          aria-label="Chat"
        >
          <i className="fa-solid fa-message" />
        </button>
      </div>

      {/* Modal diletakkan di luar .chat supaya tidak tertutup backdrop */}
      <div className="modal fade" id="modalChat" tabIndex="-1" aria-labelledby="judulChat" aria-hidden="true" ref={modalRef}>
        <div className="modal-dialog">
          <div className="modal-content">
            <form ref={formRef} onSubmit={kirimPesan}>
              <div className="modal-header">
                <h5 className="modal-title chat-title" id="judulChat">
                  Silahkan berikan pesan disini!
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Tutup" />
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label htmlFor="chatNama" className="form-label">Nama</label>
                  <input type="text" className="form-control" id="chatNama" placeholder="Masukkan nama Anda" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="chatEmail" className="form-label">Email</label>
                  <input type="email" className="form-control" id="chatEmail" placeholder="nama@example.com" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="chatPesan" className="form-label">Isi Pesan</label>
                  <textarea className="form-control" id="chatPesan" rows="4" placeholder="Tuliskan pesan Anda di sini..." required />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Batal</button>
                <button type="submit" className="btn btn-primary">kirim pesan</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
