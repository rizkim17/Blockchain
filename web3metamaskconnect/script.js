// Check MetaMask
if (window.ethereum) {
    document.getElementById("status").textContent = "✅ MetaMask Detected";
} else {
    document.getElementById("status").textContent = "❌ MetaMask Not Found";
}

// Connect
document.getElementById("connectBtn").onclick = async () => {
    if (!window.ethereum) return alert("Install MetaMask!");

    await window.ethereum.request({ method: "eth_requestAccounts" });

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const network = await provider.getNetwork();

    document.getElementById("address").textContent = await signer.getAddress();
    document.getElementById("network").textContent = Number(network.chainId);
};
