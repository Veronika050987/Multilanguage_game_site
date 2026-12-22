import './Home.css';
import { LanguageContext } from './LanguageContext';
import { useContext } from 'react';
import fact from '../img/fact.jpg';
import robot from '../img/robot.png';

function Home()
{
    const { t } = useContext(LanguageContext);
    return(
        <div className="justified-text">
            <p ></p>

            <div style={{ textAlignment: 'center', margin: '20px 0' }}>
        <img 
            src={robot} 
            alt="Programming illustration" 
            style={{ maxWidth: '100%', height: '330px', borderRadius: '8px' }} 
        />
    </div>
        </div>
    )
}
export default Home;