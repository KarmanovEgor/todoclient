import './Preloader.css'

interface PreloaderProps {
    name?: string;
}

const Preloader = (_props: PreloaderProps) => {
    return (
        <div className="preloader">
            <div className="preloader__container">
                <span className="preloader__round"></span>
            </div>
        </div>
    )
};

export default Preloader
