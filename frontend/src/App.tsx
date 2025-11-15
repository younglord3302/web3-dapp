import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import './App.css';

// Type for MetaMask
declare global {
  interface Window {
    ethereum?: any;
  }
}

// Contract ABIs and addresses (update with actual deployed addresses)
const tokenAddress = '0x5FbDB2315678afecb367f032d93F642f64180aa3'; // local
const swapAddress = '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512'; // local
const tokenABI = [
  {"inputs":[],"stateMutability":"nonpayable","type":"constructor"},
  {"inputs":[{"internalType":"address","name":"spender","type":"address"},{"internalType":"uint256","name":"allowance","type":"uint256"},{"internalType":"uint256","name":"needed","type":"uint256"}],"name":"ERC20InsufficientAllowance","type":"error"},
  {"inputs":[{"internalType":"address","name":"sender","type":"address"},{"internalType":"uint256","name":"balance","type":"uint256"},{"internalType":"uint256","name":"needed","type":"uint256"}],"name":"ERC20InsufficientBalance","type":"error"},
  {"inputs":[{"internalType":"address","name":"approver","type":"address"}],"name":"ERC20InvalidApprover","type":"error"},
  {"inputs":[{"internalType":"address","name":"receiver","type":"address"}],"name":"ERC20InvalidReceiver","type":"error"},
  {"inputs":[{"internalType":"address","name":"spender","type":"address"}],"name":"ERC20InvalidSpender","type":"error"},
  {"inputs":[],"name":"ERC20InvalidSender","type":"error"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"owner","type":"address"},{"indexed":true,"internalType":"address","name":"spender","type":"address"},{"indexed":false,"internalType":"uint256","name":"value","type":"uint256"}],"name":"Approval","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"from","type":"address"},{"indexed":false,"internalType":"uint256","name":"value","type":"uint256"}],"name":"Burn","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"to","type":"address"},{"indexed":false,"internalType":"uint256","name":"value","type":"uint256"}],"name":"Mint","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"from","type":"address"},{"indexed":true,"internalType":"address","name":"to","type":"address"},{"indexed":false,"internalType":"uint256","name":"value","type":"uint256"}],"name":"Transfer","type":"event"},
  {"inputs":[],"name":"name","outputs":[{"internalType":"string","type":"string"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"symbol","outputs":[{"internalType":"string","type":"string"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"decimals","outputs":[{"internalType":"uint8","type":"uint8"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"totalSupply","outputs":[{"internalType":"uint256","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"account","type":"address"}],"name":"balanceOf","outputs":[{"internalType":"uint256","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"value","type":"uint256"}],"name":"transfer","outputs":[{"internalType":"bool","type":"bool"}],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"address","name":"from","type":"address"},{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"value","type":"uint256"}],"name":"transferFrom","outputs":[{"internalType":"bool","type":"bool"}],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"address","name":"spender","type":"address"},{"internalType":"uint256","name":"value","type":"uint256"}],"name":"approve","outputs":[{"internalType":"bool","type":"bool"}],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"address","name":"owner","type":"address"},{"internalType":"address","name":"spender","type":"address"}],"name":"allowance","outputs":[{"internalType":"uint256","type":"uint256"}],"stateMutability":"view","type":"function"}
];
const swapABI = [
  {"inputs":[{"internalType":"address","name":"_token","type":"address"}],"stateMutability":"nonpayable","type":"constructor","outputs":[]},
  {"stateMutability":"payable","type":"function","inputs":[],"outputs":[],"name":"buyTokens"},
  {"inputs":[{"internalType":"uint256","name":"amount","type":"uint256"}],"stateMutability":"nonpayable","type":"function","outputs":[],"name":"sellTokens"}
];

function App() {
  const [account, setAccount] = useState('');
  const [ethBalance, setEthBalance] = useState('');
  const [tokenBalance, setTokenBalance] = useState('');
  const [buyAmount, setBuyAmount] = useState('0.1');
  const [sellAmount, setSellAmount] = useState('1');
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        setAccount(address);
        setConnected(true);
        await loadBalances();
      } catch (error) {
        alert('Failed to connect wallet');
        console.error(error);
      }
    } else {
      alert('Please install MetaMask!');
    }
  };

  const loadBalances = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const balance = await provider.getBalance(account);
      setEthBalance(ethers.formatEther(balance));

      const tokenContract = new ethers.Contract(tokenAddress, tokenABI, provider);
      const tBalance = await tokenContract.balanceOf(account);
      setTokenBalance(ethers.formatEther(tBalance));
    } catch (error) {
      console.error('Error loading balances:', error);
    }
  };

  const buyTokens = async () => {
    if (!connected) return;
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const swapContract = new ethers.Contract(swapAddress, swapABI, signer);
      const tx = await swapContract.buyTokens({ value: ethers.parseEther(buyAmount) });
      await tx.wait();
      await loadBalances();
      alert('Tokens bought successfully!');
    } catch (error) {
      console.error(error);
      alert('Transaction failed');
    }
    setLoading(false);
  };

  const sellTokens = async () => {
    if (!connected) return;
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const tokenContract = new ethers.Contract(tokenAddress, tokenABI, signer);
      await tokenContract.approve(swapAddress, ethers.parseEther(sellAmount));
      const swapContract = new ethers.Contract(swapAddress, swapABI, signer);
      const tx = await swapContract.sellTokens(ethers.parseEther(sellAmount));
      await tx.wait();
      await loadBalances();
      alert('Tokens sold successfully!');
    } catch (error) {
      console.error(error);
      alert('Transaction failed');
    }
    setLoading(false);
  };

  useEffect(() => {
    if (account) {
      loadBalances();
    }
  }, [account]);

  return (
    <div className="App">
      <h1>Web3 Token Swap dApp</h1>
      {!connected ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <div>
          <p>Connected Account: {account}</p>
          <p>ETH Balance: {ethBalance}</p>
          <p>STK Balance: {tokenBalance}</p>
          
          <h2>Buy Tokens</h2>
          <input
            type="text"
            value={buyAmount}
            onChange={(e) => setBuyAmount(e.target.value)}
            placeholder="ETH Amount"
          />
          <button onClick={buyTokens} disabled={loading}>
            {loading ? 'Processing...' : 'Buy Tokens'}
          </button>
          
          <h2>Sell Tokens</h2>
          <input
            type="text"
            value={sellAmount}
            onChange={(e) => setSellAmount(e.target.value)}
            placeholder="STK Amount"
          />
          <button onClick={sellTokens} disabled={loading}>
            {loading ? 'Processing...' : 'Sell Tokens'}
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
