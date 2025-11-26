// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

contract GroupPlatform is ZamaEthereumConfig {
    struct Group {
        address creator;
        string name;
        bytes32 descriptionHash;
        bool isPrivate;
    }

    mapping(uint256 => Group) public groups;
    mapping(uint256 => address[]) public groupMembers;
    uint256 public groupCounter;

    event GroupCreated(uint256 indexed groupId, address indexed creator);
    event MemberAdded(uint256 indexed groupId, address indexed member);
    event ActivityRecorded(uint256 indexed groupId, address indexed member);

    function createGroup(
        string memory name,
        bytes32 encryptedDescription,
        bool isPrivate
    ) external returns (uint256 groupId) {
        groupId = groupCounter++;
        groups[groupId] = Group({
            creator: msg.sender,
            name: name,
            descriptionHash: encryptedDescription,
            isPrivate: isPrivate
        });
        groupMembers[groupId].push(msg.sender);
        emit GroupCreated(groupId, msg.sender);
    }

    function addMember(uint256 groupId, address member) external {
        Group storage group = groups[groupId];
        require(group.creator == msg.sender, "Not creator");
        groupMembers[groupId].push(member);
        emit MemberAdded(groupId, member);
    }
}

