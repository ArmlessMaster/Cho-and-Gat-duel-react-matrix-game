import "./hitProbabilityTable.scss"; 
 
const HitProbabilityTable = ({ title, probability, onChange }) => { 
  return ( 
    <div className="nes-table-responsive"> 
      <table className="nes-table is-bordered is-centered is-dark"> 
        <caption>{title}</caption> 
        <thead> 
          <tr> 
            <th>A</th> 
            <th>B</th> 
            <th>C</th> 
            <th>D</th> 
          </tr> 
        </thead> 
        <tbody> 
          <tr> 
            {probability.map((cell, columnIndex) => ( 
              <td key={columnIndex}> 
                <input 
                    type="number" 
                    className="nes-input is-dark" 
                    step="0.1" 
                    value={cell} 
                    onChange={(event) => onChange(event, columnIndex)} 
                  /> 
              </td> 
            ))} 
          </tr> 
        </tbody> 
      </table> 
    </div> 
  ); 
}; 
 
export default HitProbabilityTable;