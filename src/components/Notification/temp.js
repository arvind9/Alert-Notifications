// Write your code here
import {GrFormClose} from 'react-icons/gr'
import './index.css'

const Notification = props => {
  const {alertMessages} = props
  const {alertType, alertMsg, col, icon: Icon} = alertMessages
  return (
    <div>
      <li className="li-items">
        <div>
          <div className={`icon-type ${col}`}>
            <Icon className="icon" />
            <h1 className={col}>{alertType}</h1>
          </div>
          <p>{alertMsg}</p>
        </div>
        <GrFormClose className="icon" />
      </li>
    </div>
  )
}

export default Notification
