// components/SettingsModal.jsx
const SettingsModal = ({ onClose }) => {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
        <div className="bg-white p-5 rounded-lg w-80">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-lg">Settings</h2>
            <button onClick={onClose}>✕</button>
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium">Theme</label>
            <select className="w-full border px-2 py-1 rounded">
              <option>Light</option>
              <option>Dark</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Language</label>
            <select className="w-full border px-2 py-1 rounded">
              <option>Eng</option>
              <option>Esp</option>
            </select>
          </div>
        </div>
      </div>
    );
  };
  
  export default SettingsModal;
  