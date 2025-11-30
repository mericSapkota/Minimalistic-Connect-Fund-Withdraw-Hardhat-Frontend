import { abi, contractAddress } from "./constants.js";

const connectBtn = document.querySelector(".connectWallet");
const fundBtn = document.querySelector(".fund");
const getBalanceBtn = document.querySelector(".getBalance");
const withdrawBtn = document.querySelector(".withdraw");
connectBtn.onclick = connect;
fundBtn.onclick = fund;
getBalanceBtn.onclick = getBalance;
withdrawBtn.onclick = withdraw;

async function connect() {
  if (typeof window.ethereum !== "undefined") {
    try {
      await window.ethereum.request({ method: "eth_requestAccounts" });
      connectBtn.innerHTML = "COnnected";
    } catch (error) {
      console.error(error);
    }
  }
}

async function withdraw() {
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const contract = new ethers.Contract(contractAddress, abi, signer);

  try {
    const txResponse = await contract.withdraw({ gasLimit: 300000 });
    console.log(txResponse);
    await listenForTransactionMine(txResponse, provider);
    console.log("done");
  } catch (error) {
    console.error(error);
  }
}

async function fund() {
  const ethAmt = document.getElementById("ethAmt").value;
  const ethAmtParsed = ethers.parseEther(ethAmt);

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const contract = new ethers.Contract(contractAddress, abi, signer);

  try {
    const txResponse = await contract.fund({ value: ethAmtParsed, gasLimit: 300000 });
    console.log(txResponse);
    await listenForTransactionMine(txResponse, provider);
    console.log("done");
  } catch (error) {
    console.error(error);
  }
}

function listenForTransactionMine(txResponse, provider) {
  console.log(`Mining ${txResponse.hash}...`);
  return new Promise((resolve, reject) => {
    provider.once(txResponse.hash, (txReceipt) => {
      console.log(`Completed with ${txReceipt.confirmations} confirmations.`);
      resolve();
    });
  });
}

async function getBalance() {
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const contract = new ethers.Contract(contractAddress, abi, signer);
  const myAddress = await signer.getAddress();
  const amountFunded = await contract.getAddressToAmountFunded(myAddress);
  console.log("Amount you funded:", ethers.formatEther(amountFunded), "ETH");
}

async function debugPriceData() {
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const contract = new ethers.Contract(contractAddress, abi, signer);

  // Get the price feed address the contract is using
  const priceFeedAddress = await contract.getPriceFeed();
  console.log("Price Feed Address in Contract:", priceFeedAddress);

  // Create a price feed contract instance
  const priceFeedAbi = [
    "function latestRoundData() external view returns (uint80 roundId, int256 answer, uint256 startedAt, uint256 updatedAt, uint80 answeredInRound)",
  ];
  const priceFeed = new ethers.Contract(priceFeedAddress, priceFeedAbi, provider);

  // Get the actual price data
  const roundData = await priceFeed.latestRoundData();
  console.log("Raw Price (answer):", roundData.answer.toString());
  console.log("Price with 10 decimals added:", (roundData.answer * 10000000000n).toString());

  // Test the conversion with 0.1 ETH
  const testAmount = ethers.parseEther("0.1");
  console.log("Testing with 0.1 ETH:", testAmount.toString());

  const ethPrice = roundData.answer * 10000000000n; // Same as getPrice()
  const ethAmountInUsd = (ethPrice * testAmount) / ethers.parseEther("1");
  console.log("0.1 ETH in USD (with 18 decimals):", ethAmountInUsd.toString());
  console.log("MINIMUM_USD required:", ethers.parseEther("50").toString());
  console.log("Is 0.1 ETH enough?", ethAmountInUsd >= ethers.parseEther("50"));
}
