# Web3 Token Swap dApp

A comprehensive decentralized application (dApp) demonstrating token swapping functionality on the Ethereum blockchain. This project showcases full-stack Web3 development including smart contract development, testing, deployment, and frontend integration with wallet connectivity.

## 🚀 Features

- **Wallet Connection**: MetaMask integration for secure wallet connection
- **Token Swap Interface**: Buy and sell custom ERC-20 tokens with ETH
- **Real-time Balance Display**: View ETH and token balances from blockchain
- **Smart Contract Interactions**: Direct interaction with deployed smart contracts
- **Transaction Handling**: Complete transaction lifecycle with loading states and confirmations
- **Responsive UI**: Clean, user-friendly interface built with React

## 🏗️ Architecture

### Backend (Smart Contracts)
- **Solidity 0.8.20**: Smart contract development
- **Hardhat**: Development framework and testing suite
- **OpenZeppelin**: Audited ERC-20 implementation
- **Tokens**:
  - **SimpleToken (STK)**: ERC-20 token with 1000 initial supply
  - **TokenSwap**: DEX contract enabling token-ETH swaps (rate: 0.1 ETH per STK token)

### Frontend
- **React 19 + TypeScript**: Modern frontend framework
- **Vite**: Fast development build tool
- **Ethers.js v6**: Web3 library for blockchain interaction
- **MetaMask Integration**: Browser extension wallet support

### Testing & Development
- **Hardhat Tests**: Comprehensive smart contract unit tests
- **Local Blockchain**: Hardhat Network for development
- **Local Frontend**: Vite dev server with hot reload

## 📋 Prerequisites

- **Node.js 20.18+** (Vite requirement)
- **MetaMask Browser Extension** (or compatible Web3 wallet)
- **Git** (version control)

## 🔧 Installation & Setup

### 1. Clone Repository
```bash
git clone <your-repository-url>
cd web3
```

### 2. Smart Contracts Setup
```bash
# Navigate to contracts directory
cd contracts

# Install dependencies
npm install

# Run smart contract tests
npx hardhat test

# Start local blockchain
npx hardhat node
```

### 3. Frontend Setup
```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🎮 Usage

### Local Development

1. **Start Local Blockchain**:
   ```bash
   cd contracts && npx hardhat node
   ```

2. **Deploy Contracts**:
   ```bash
   cd contracts
   npx hardhat run scripts/deploy.js --network localhost
   ```

3. **Start Frontend**:
   ```bash
   cd frontend && npm run dev
   ```

4. **Access Application**:
   - Open [http://localhost:5174](http://localhost:5174) in your browser
   - Click "Connect Wallet"
   - Configure MetaMask to use Localhost 8545 network

### Production Deployment

#### Sepolia Testnet

1. **Get API Keys**:
   - Create [Infura Project](https://infura.io) for Sepolia RPC access
   - Export or create private key (NEVER commit to git)

2. **Environment Setup**:
   ```bash
   cd contracts
   echo "INFURA_PROJECT_ID=your_infura_project_id_here" > .env
   echo "PRIVATE_KEY=your_private_key_without_0x_here" >> .env
   ```

3. **Deploy to Sepolia**:
   ```bash
   npx hardhat run scripts/deploy.js --network sepolia
   ```

4. **Update Frontend**:
   - Update contract addresses in `frontend/src/App.tsx`
   - Deploy frontend to hosting service (Vercel, Netlify, etc.)
   - Update MetaMask network to Sepolia

## 🧪 Testing

### Smart Contracts
```bash
cd contracts
npx hardhat test
```

### Manual Testing
1. **Connect Wallet**: Ensure MetaMask is connected
2. **Check Balances**: Verify ETH and token balances update
3. **Token Swap**:
   - Buy tokens: Input ETH amount, click "Buy Tokens"
   - Sell tokens: Input token amount, click "Sell Tokens"
4. **Transaction Confirmation**: Monitor MetaMask for transaction updates

## 📁 Project Structure

```
web3/
├── contracts/                 # Hardhat project
│   ├── contracts/            # Solidity source files
│   │   ├── SimpleToken.sol   # ERC-20 token contract
│   │   └── TokenSwap.sol     # Token swapping contract
│   ├── test/                 # Smart contract tests
│   ├── scripts/              # Deployment scripts
│   └── hardhat.config.js     # Hardhat configuration
├── frontend/                 # React application
│   ├── src/
│   │   ├── App.tsx          # Main dApp component
│   │   └── main.tsx         # React entry point
│   ├── package.json          # Frontend dependencies
│   └── vite.config.ts        # Vite configuration
└── README.md                 # This file
```

## 🎯 Smart Contract Details

### SimpleToken (ERC-20)
- **Symbol**: STK
- **Initial Supply**: 1000 tokens
- **Decimals**: 18 (standard)

### TokenSwap
- **Exchange Rate**: 0.1 ETH = 1 STK token
- **Functions**:
  - `buyTokens()`: Buy tokens with ETH
  - `sellTokens(uint256 amount)`: Sell tokens for ETH
- **Liquidity Management**: Contract holds token and ETH reserves

## 🔗 Contract Addresses

### Local Development (Hardhat)
- **SimpleToken**: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
- **TokenSwap**: `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`

### Sepolia Testnet (Update after deployment)
- **SimpleToken**: `DEPLOYED_ADDRESS_HERE`
- **TokenSwap**: `DEPLOYED_ADDRESS_HERE`

## 🛡️ Security Considerations

- **Private Keys**: Never commit private keys to version control
- **API Keys**: Use environment variables for sensitive data
- **Test Networks**: Always test on testnets before mainnet deployment
- **Contract Audits**: Consider professional smart contract audits for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes and test thoroughly
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📚 Additional Resources

- [Ethereum Documentation](https://ethereum.org/developers/docs/)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [Hardhat Documentation](https://hardhat.org/docs)
- [Ethers.js Documentation](https://docs.ethers.org/v6/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)

## 🆘 Troubleshooting

- **MetaMask Connection Issues**: Ensure MetaMask is unlocked and connected to correct network
- **Transaction Failures**: Check gas limits and account balance
- **Build Errors**: Run `npm install` in respective directories
- **Port Conflicts**: Stop other dev servers if ports are in use

## 📞 Support

For questions or issues, please create an issue in this repository.
