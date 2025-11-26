# WEBSITE_SPEC.md - Guild (Shadow Groups Platform)

> **NOTE:** This file is for the frontend developer. After the website is created, this file can be deleted from the repository.

## General Description

Guild is a groups platform with encrypted membership and messages. Group membership and messages remain private.

## Website Structure

### Home Page (/)

**Header:**
- Logo "Guild" (click → home)
- Navigation:
  - "Groups" (click → /groups)
  - "Create Group" (click → /create-group)
  - "My Groups" (click → /my-groups)
  - "Messages" (click → /messages)
- "Connect Wallet" button

**Hero:**
- Title: "Private Groups Platform"
- Subtitle: "Create and join groups with encrypted membership"
- Button "Browse Groups" (click → /groups)

**Features:**
- "Encrypted Membership" - membership stays private
- "Private Messages" - messages encrypted
- "Secure Groups" - groups with privacy
- "Group Privacy" - your groups stay hidden

### Page "Groups" (/groups)

**Group List:**
- Cards for each group:
  - Group Name
  - Description (encrypted preview)
  - Members Count (encrypted)
  - Category
  - Privacy Level (Public, Private, Secret)
  - Button "View Group"
  - Button "Join Group" (if public or invited)

**Filters:**
- By Category
- By Privacy Level
- By Member Count (encrypted range)
- Search bar

### Page "Create Group" (/create-group)

**Form:**
- Field "Group Name" (text)
- Field "Description" (textarea, will be encrypted)
- Field "Category" (dropdown)
- Field "Privacy Level" (dropdown: Public, Private, Secret)
- Field "Invite Members" (address list, optional)
- Button "Create Group"
  - On click: creates group with encrypted settings
  - Shows "Group created successfully"
  - Redirects to /my-groups

### Page "My Groups" (/my-groups)

**Tabs:**
- "Joined" (groups you're in)
- "Created" (groups you created)
- "Invited" (group invitations)

**Tab "Joined":**
- List of groups you're in
- Member count (encrypted)
- Recent activity (encrypted)
- Button "View Group"
- Button "Leave Group"

**Tab "Created":**
- Groups you created
- Members (encrypted count)
- Button "Manage Group"
- Button "Invite Members"
- Button "Delete Group"

### Page "Group" (/group/[groupId])

**Group View:**
- Group name and description (encrypted, button "Decrypt")
- Members list (encrypted, shown as "***")
- Messages feed (all encrypted, shown as "***")
- Message input (will be encrypted)
- Button "Decrypt Messages" - decrypt all messages
- Button "Invite Members"
- Button "Leave Group"

### Page "Messages" (/messages)

**Conversation List:**
- List of conversations:
  - Group/User name
  - Last message (encrypted, shown as "***")
  - Timestamp
  - Unread indicator
  - Click → opens conversation

**Conversation:**
- Messages list (encrypted, shown as "***")
- Message input (will be encrypted)
- Button "Send Message" - encrypts and sends
- Button "Decrypt Messages" - decrypt conversation

## Common UI Elements

### Modals

**Modal "Group Details":**
- Full group information
- Encrypted fields shown as "***"
- Members (encrypted)
- Button "Join Group"
- Button "Decrypt Group"
- Button "Close"

**Modal "Decrypt Messages":**
- Warning: "Decrypting will reveal all messages. Continue?"
- Buttons: "Cancel", "Confirm Decrypt"

### Notifications

- "Group created successfully" (green)
- "Joined group successfully" (green)
- "Message sent successfully" (green)
- "Messages decrypted" (info)

### Loading

- "Encrypting message..."
- "Sending message..."
- "Creating group..."
- "Decrypting messages..."

## Navigation

- `/` - Home
- `/groups` - Browse groups
- `/create-group` - Create group
- `/my-groups` - My groups
- `/group/[id]` - Group view
- `/messages` - Messages

## Design

- Social/groups theme
- Modern, community-focused design
- Message interface
- Encrypted data as "***"
- Responsive design

## Technical Requirements

- Web3 wallet integration
- Zama FHEVM for message encryption
- Display encrypted data as "***"
- Group management
- Messaging system
- Member management
- Decryption on user request

