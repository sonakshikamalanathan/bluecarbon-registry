// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ProjectNFT is ERC721, Ownable {
    uint256 public nextId;
    mapping(uint256 => string) public ipfsHash;

    constructor() ERC721("BlueCarbonProject", "BCP") {}

    function mintProject(address to, string memory _ipfsHash) external onlyOwner returns (uint256) {
        nextId++;
        _mint(to, nextId);
        ipfsHash[nextId] = _ipfsHash;
        return nextId;
    }
}
