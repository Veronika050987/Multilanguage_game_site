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
            <div className="space-bg">
                <span className="star s1"></span>
                <span className="star s2"></span>
                <span className="star s3"></span>
                <span className="star s4"></span>
                <span className="star s5"></span>
                <span className="star s6"></span>
                <span className="star s7"></span>
                <span className="star s8"></span>
                <span className="star s9"></span>
                <span className="star s10"></span>

                <span className="meteor m1"></span>
                <span className="meteor m2"></span>
                <span className="meteor m3"></span>
                <span className="meteor m4"></span>
            </div>

            <div style={{ position: 'relative', zIndex: 2, textAlignment: 'center', margin: '20px 0' }}>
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