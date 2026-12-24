import './Sidebar.css'
import logo from './assets/ecotrack-logo.svg'
import resumeIcon from './assets/resumen.svg'
import gastosIcon from './assets/mis-gastos.svg'

function Sidebar() 
{
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <img src={logo} alt="EcoTrack Logo" />
                <h2 className="sidebar-main-title">EcoTrack</h2>
            </div>
            
            <span className="sidebar-title">Mi espacio</span>
            <ul className="sidebar-list">
                <li className="sidebar-item">
                    <button className="sidebar-button"><img src={resumeIcon}/>Resumen</button>
                </li>
                <li className="sidebar-item">
                    
                    <button className="sidebar-button"><img src={gastosIcon}/>Mis gastos</button>
                </li>
            </ul>
        </aside>
    );
}

export default Sidebar;