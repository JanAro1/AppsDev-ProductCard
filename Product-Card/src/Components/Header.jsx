import gpuLogo from "../assets/GPU.png";

function Header() {
  return (
    <>
      <div className="cmp-header-container">
        <img src={gpuLogo} alt="gpu" className="cmp-header-logo" />
        <div className="cmp-header">
          <h2>JVA GPU Hub</h2>
          <p className="cmp-tagline">Powering 4K, 8K & AI Performance</p>
        </div>
      </div>
      <hr />
    </>
  );
}

export default Header;