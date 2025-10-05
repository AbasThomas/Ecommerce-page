import './Header.css'
function Header() {
    let cardStyle  = {
        backgroundImage: `url()`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height : 550
    }

    return (
        <div style={cardStyle} className='title'></div>
    )
}
export default Header;