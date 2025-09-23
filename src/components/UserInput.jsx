export default function UserInput({ inputObj, onChange }) {
  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label>Initial Investment</label>
          <input
            type="text"
            value={inputObj.initialInvestment}
            onChange={e => {
              onChange(e, 'initialInvestment')
            }}
            required
          />
        </p>
        <p>
          <label>Annual Investment</label>
          <input
            type="text"
            value={inputObj.annualInvestment}
            onChange={e => {
              onChange(e, 'annualInvestment')
            }}
            required
          />
        </p>
      </div>
      <div className="input-group">
        <p>
          <label>Expected Return</label>
          <input
            type="text"
            value={inputObj.expectedReturn}
            onChange={e => {
              onChange(e, 'expectedReturn')
            }}
            required
          />
        </p>
        <p>
          <label>Duration</label>
          <input
            type="text"
            value={inputObj.duration}
            onChange={e => {
              onChange(e, 'duration')
            }}
            required
          />
        </p>
      </div>
    </section>
  )
}
