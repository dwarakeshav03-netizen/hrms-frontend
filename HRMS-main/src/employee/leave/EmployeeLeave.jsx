import "./EmployeeLeave.css";

const EmployeeLeave = () => {
  return (
    <div className="employee-leave">
      <h2>My Leave</h2>

      <div className="leave-balance">
        <div className="leave-box">
          <h3>Total Leaves</h3>
          <p>20</p>
        </div>
        <div className="leave-box">
          <h3>Used</h3>
          <p>12</p>
        </div>
        <div className="leave-box">
          <h3>Remaining</h3>
          <p>8</p>
        </div>
      </div>

      <div className="leave-card">
        <h3>Leave History</h3>

        <table className="leave-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>10 Jan 2026</td>
              <td>Casual Leave</td>
              <td><span className="status approved">Approved</span></td>
            </tr>
            <tr>
              <td>22 Jan 2026</td>
              <td>Sick Leave</td>
              <td><span className="status pending">Pending</span></td>
            </tr>
          </tbody>
        </table>

        <button className="apply-btn">Apply Leave</button>
      </div>
    </div>
  );
};

export default EmployeeLeave;
