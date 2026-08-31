import React from "react";

const SignalControls = ({
  onSpawn,
  onExport,
}) => {
  return (
    <div className="control-panel">
      <h3>System Controls</h3>

      <div className="button-group">
        <button
          className="btn btn-primary"
          onClick={onSpawn}
        >
          ➕ SPAWN VEHICLE
        </button>

        <button
          className="btn btn-success"
          onClick={onExport}
        >
          📊 EXPORT TRAFFIC DATA
        </button>
      </div>
    </div>
  );
};

export default SignalControls;