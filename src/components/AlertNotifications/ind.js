// Write your code here
import {Component} from 'react'
import {AiFillCheckCircle} from 'react-icons/ai'
import {RiErrorWarningFill} from 'react-icons/ri'
import {MdWarning, MdInfo} from 'react-icons/md'
import {GrFormClose} from 'react-icons/gr'
import Notification from '../Notification'
import './index.css'

const alerts = [
  {
    alertType: 'Success',
    alertMsg: 'You can access all the files in the folder',
    icon: AiFillCheckCircle,
    col: 'green',
  },
  {
    alertType: 'Error',
    alertMsg: 'Sorry, you are not authorized to have access to delete the file',
    icon: RiErrorWarningFill,
    col: 'red',
  },
  {
    alertType: 'Warning',
    alertMsg: 'Viewers of this file can see comments and suggestions',
    icon: MdWarning,
    col: 'yellow',
  },
  {
    alertType: 'Info',
    alertMsg: 'Anyone on the internet can view these files',
    icon: MdInfo,
    col: 'blue',
  },
]

class AlertNotifications extends Component {
  render() {
    return (
      <div className="bg">
        <h1>Alert Notifications</h1>

        <ul className="ul-items">
          {alerts.map(each => {
            const Icon = each.icon
            return (
              <Notification>
                <li className="li-items">
                  <div>
                    <div className={`icon-type ${each.col}`}>
                      <Icon className="icon" />
                      <h1 className={each.col}>{each.alertType}</h1>
                    </div>
                    <p>{each.alertMsg}</p>
                  </div>
                </li>
              </Notification>
            )
          })}
        </ul>
      </div>
    )
  }
}

export default AlertNotifications
