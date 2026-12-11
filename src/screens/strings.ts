export const strings = {
  login: {
    title: "ToolBooks",
    emailPlaceholder: "Please enter a valid e-mail",
    loginButton: "Login",
    noAccount: "Create An Account",
    signUpLink: "Sign Up",
    or: "or",
    facebook: "Continue with Facebook",
  },

  createAccount: {
    title: "Create account",
    namePlaceholder: "Please enter your full name (first name, last name)",
    addressPlaceholder: "Please enter your address",
    phonePlaceholder: "Please enter your phone number",
    createButton: "Create",
  },

  itemList: {
    greeting: (name: string) => `Hi ${name}!`,
    title: "My items",
    count: (n: number) => (n === 1 ? "1 item" : `${n} items`),
    noItems: "You have no items yet",
    noCategory: "Select a category to see your items",
  },

  itemDetails: {
    addedAt: (date: string) => `Added: ${date}`,
    photoCount: (n: number) => `${n} photos · swipe to see them all`,
  },

  photo: {
    label: "Photos (optional)",
    add: "Add photo",
    addTitle: "Add a photo",
    chooseFromLibrary: "Choose from library",
    remove: "Remove photo",
    count: (n: number, max: number) => `${n} of ${max} photos`,
    maxReached: (max: number) => `That's the maximum of ${max} photos`,
    noCameraTitle: "No camera",
    noCameraMessage: "The camera isn't available on this device.",
    take: "Take photo",
    retake: "Retake photo",
    deniedTitle: "Camera access needed",
    deniedMessage: "Allow camera access in your phone's settings to take photos of your items.",
  },

  editItem: {
    title: "Edit item",
    subtitle: "Tap an item to change it",
    name: "Name",
    author: "Author",
    isbn: "ISBN (optional)",
    brand: "Brand",
    model: "Model",
    size: "Size",
    condition: "Condition",
    saveButton: "Save",
    nameRequired: "Please enter a name",
  },

  home: {
   description: "Here's what's happening with your things",
   activeLoans: "Active Loans",
   status: "Pending requests",
   answer: "Needs your answer",
   overdue: "overdue",
  },

  loanRequests: {
    incoming: "Incoming",
    sent: "Sent",
    noRequests: "You have no loan requests",
    noSent: "You haven't asked to borrow anything yet. Find things under Group items.",
    to: (name: string) => `To: ${name}`,
    acceptedHint: "Approved! You'll find it under Loans.",
    cancelRequest: "Cancel request",
    cancelTitle: "Cancel request?",
    cancelMessage: (item: string) => `Your request to borrow ${item} will be removed.`,
    keep: "Keep it",
    alreadyLentTitle: "Already lent out",
    alreadyLent: (item: string) => `${item} is lent out right now. You can approve when it's back.`,
    from: (name: string) => `From: ${name}`,
    unknownUser: "Unknown user",
    requestedAt: (date: string) => `Requested: ${date}`,
    approve: "Approve",
    decline: "Decline",
    cancel: "Cancel",
    approveTitle: "Approve request?",
    approveMessage: (item: string, name: string, days: number) =>
      `${name} can borrow ${item} for ${days} days.`,
    declineTitle: "Decline request?",
    declineMessage: (item: string, name: string) => `${name} won't be able to borrow ${item}.`,
  },

  // Call / E-mail / Map buttons on a loan
  contact: {
    call: "Call",
    email: "E-mail",
    map: "Map",
    failedTitle: "Couldn't open",
    failed: "This phone can't open that. Try from another app.",
  },

  loans: {
    title: "Loans",
    lentOut: "Lent out",
    borrowed: "Borrowed",
    tab: (label: string, count: number) => (count > 0 ? `${label} (${count})` : label), // "Overdue (2)"
    // Shown when a tab has no loans
    empty: {
      active: "Nothing is lent out or borrowed right now",
      overdue: "Nothing is overdue 🎉",
      returned: "No returned loans yet",
    },
    lentTo: (name: string) => `Lent to: ${name}`,
    borrowedFrom: (name: string) => `Borrowed from: ${name}`,
    unknownUser: "Unknown user",
    loanedAt: (date: string) => `Since: ${date}`,
    dueAt: (date: string) => `Due: ${date}`,
    returnedAt: (date: string) => `Returned: ${date}`,
    // Buttons
    markReturned: "Mark as returned",
    extend: "Extend",
    askBack: "Ask for it back",
    reportReturned: "I've returned it",
    // Confirmations
    markReturnedTitle: "Is it back?",
    markReturnedMessage: (item: string, name: string) => `Confirm that ${name} has returned ${item}.`,
    extendTitle: "Extend the loan?",
    extendMessage: (name: string, date: string) => `${name} can keep it until ${date}.`,
    reportReturnedTitle: "Handed it back?",
    reportReturnedMessage: (name: string) => `${name} will be asked to confirm that they got it back.`,
    // Status notes on the card
    returnReportedByBorrower: (name: string) => `${name} says it's returned. Please confirm.`,
    waitingForOwner: "Waiting for the owner to confirm",
    // The message "Ask for it back" shares
    askBackMessage: (name: string, item: string) =>
      `Hi ${name}! Could I have ${item} back? It was due a while ago. Thanks!`,
  },
  profile: {
    title: "Profile",
    changePhoto: "Change photo",
    editButton: "Edit profile",
    editSubtitle: "Other people see this when you lend or borrow",
    name: "Name",
    save: "Save",
    photoTitle: "Profile photo",
    addPhoto: "Add photo",
    phone: "Phone",
    email: "Email",
    address: "Address",
    emptyValue: "—", // shown when a contact detail is missing
  },

  logout: {
    confirmTitle: "Log out?",
    confirmMessage: "You will need to log in again.",
  },

  // Error messages shown on the login and create-account pages
  auth: {
    emailMissing: "Please enter your e-mail",
    emailInvalid: "That doesn't look like a valid e-mail",
    noAccount: "No account found for that e-mail",
    enterValidEmail: "Please enter a valid e-mail",
    nameMissing: "Please enter your name",
    emailTaken: "An account with that e-mail already exists",
    facebookNotSetUpTitle: "Facebook login isn't set up yet",
    facebookNotSetUp: "Add your Supabase details to .env.local and turn on Facebook in Supabase. See .env.example.",
    facebookFailedTitle: "Couldn't log in with Facebook",
    facebookFailed: "Something went wrong. Please try again.",
    facebookNoEmail: "We need your e-mail address. Please allow ToolBooks to see your e-mail on Facebook.",
  },

  categories: {
    book: "Books",
    tool: "Tools",
    clothes: "Clothes",
  },

  groups: {
    title: "Groups",
    subtitle: "People you lend and borrow with",
    noGroups: "You're not in any group yet. Create one to share things with people you trust.",
    newGroup: "New group",
    newGroupSubtitle: "Share your things with people you trust",
    name: "Name",
    namePlaceholder: "e.g. Neighbours",
    picture: "Picture",
    members: "Members",
    items: "Items",
    onLoan: "On loan",
    overdue: "Overdue",
    create: "Create group",
    nameRequired: "Please give the group a name",
    cardInfo: (members: number, items: number) =>
      `${members} ${members === 1 ? "member" : "members"} · ${items} ${items === 1 ? "item" : "items"}`,
    onLoanCount: (n: number) => `${n} on loan`,
    overdueCount: (n: number) => `${n} overdue`,
    nothingOnLoan: "Nothing on loan",
    startedBy: (name: string, date: string) => `Started by ${name} · ${date}`,
    chosenCount: (n: number) => `${n} chosen`,
    you: "You",
    admin: "Admin",
    memberInfo: (items: number, lentOut: number) =>
      `${items} ${items === 1 ? "item" : "items"}${lentOut > 0 ? ` · ${lentOut} lent out` : ""}`,
    addMember: "Add member",
    addMembersTitle: "Add members",
    addButton: "Add",
    nobodyToAdd: "Everyone is already in this group",
    pickSomeone: "Choose at least one person",
    noItems: "Nobody in this group has added any items yet",
    noItemsInFilter: "No items in the chosen categories",
    available: "Available",
    lentTo: (name: string) => `Lent to ${name}`,
    notFound: "This group doesn't exist",
  },

  groupItems: {
    title: "Group items",
    subtitle: (n: number) => `${n} ${n === 1 ? "item" : "items"} from people in your groups`,
    availableOnly: "Available only",
    noGroups: "Join or create a group to see what others can lend you.",
    noItems: "Nobody in your groups has added any items yet",
    noMatch: "No items match the filters",
  },

  borrow: {
    title: "Ask to borrow",
    subtitle: (owner: string) => `${owner} gets your request and answers on their Loan requests page.`,
    loanLength: (days: number) => `A loan lasts ${days} days. The owner can extend it.`,
    lentOutNow: (owner: string) => `It's lent out right now. You can still ask; ${owner} can approve when it's back.`,
    alreadyAsked: (owner: string) => `You've already asked. Waiting for ${owner}'s answer.`,
    message: "Message (optional)",
    messagePlaceholder: "E.g. Could I pick it up on Saturday?",
    send: "Send request",
    notSent: "The request couldn't be sent. Try again.",
    sentTitle: "Request sent",
    sent: (item: string, owner: string) => `${owner} will see that you want to borrow ${item}.`,
    requested: "Requested",
    theOwner: "The owner",
  },

  emoji: {
    wavingHand: "👋",
    handshake: "🤝",
    package: "📦",
    mailbox: "📬",
    plus: "➕",
    silhouette: "👤",
    phone: "📞",
    envelope: "✉️",
    pin: "📍",
    books: "📚",
    wrench: "🔧",
    tShirt: "👕",
    edit: "✎",
    chevron: "›",
  },

  common: {
    close: "Close",
    loading: "Loading…",
    loadFailed: "Couldn't load the data. Check your connection and try again.",
    tryAgain: "Try again",
    cancel: "Cancel",
    back: "Back",
    home: "Home",
    appName: "ToolBooks",
    no: "No",
    yes: "Yes",
    myItems: "My items",
    addItems: "Add item",
    welcome: (page: string) => `Welcome to\n${page}!`,
    emailPlaceholder: "Please enter a valid e-mail",
    greeting: (name: string) => `Hi ${name}!`,
    status: {
      active: "Active",
      overdue: "Overdue",
      returned: "Returned",
      pending: "Pending",
      accepted: "Accepted",
      declined: "Declined",
     
    },

    title: "Add item",
    category: "Category",
    addButton: "Add",
    logOut: "Log out",
    loanRequests: "Loan requests",
  },

  // The tour shown the first time someone logs in
  tutorial: {
    skip: "Skip",
    next: "Next",
    start: "Get started",
    step: (n: number, total: number) => `Step ${n} of ${total}`,
    slides: [
      {
        title: "Welcome to ToolBooks",
        text: "Lend and borrow books, tools and clothes with people you trust. Here's a quick tour.",
      },
      {
        title: "Add your things",
        text: "Use Add item to add something you can lend out: a category, a few details and up to 5 photos. Change it later under Edit item.",
      },
      {
        title: "Make a group",
        text: "Start a group with neighbours, friends or family. Everyone in it can see each other's things under Group items.",
      },
      {
        title: "Lend and borrow",
        text: "Answer requests under Loan requests. Loans shows what you've lent out and borrowed: extend a loan, ask for it back or mark it returned.",
      },
      {
        title: "Find your way",
        text: "Switch pages with the icons on the left or the ☰ menu. Stuck? Tap ? in the top right corner for help on any page.",
      },
    ],
  },

  // The ? button in the top right corner: a short guide for each page
  help: {
    button: "Help for this page",
    gotIt: "Got it",
    pages: {
      home: {
        title: "Home",
        tips: [
          "A quick overview of your things, loans and requests.",
          "Tap a box to go to that page.",
          "The red text shows how many loans are overdue.",
        ],
      },
      items: {
        title: "My items",
        tips: [
          "Everything you own and can lend out.",
          "Use the chips at the top to show only books, tools or clothes.",
          "Tap an item to see its photos and details.",
        ],
      },
      addItem: {
        title: "Add item",
        tips: [
          "Pick a category, then fill in the fields.",
          "Add up to 5 photos: take one or choose from your library.",
          "Tap Add to save it. It shows up in My items and in your groups.",
        ],
      },
      editItem: {
        title: "Edit item",
        tips: [
          "Tap an item to change its name, details or photos.",
          "Press Save when you're done, or Close to keep it as it was.",
        ],
      },
      loans: {
        title: "Loans",
        tips: [
          "Active, Overdue and Returned at the top show loans by status. Overdue opens first when something is late.",
          "Lent out: things others have borrowed from you. Borrowed: things you have.",
          "Mark as returned when you get something back.",
          "Extend gives the borrower 7 more days. Ask for it back appears when a loan is overdue.",
          "Borrowed something? Tap I've returned it, and the owner confirms.",
          "Call, E-mail and Map help you agree on when and where to hand things over.",
        ],
      },
      loanRequests: {
        title: "Loan requests",
        tips: [
          "People asking to borrow your things.",
          "Approve starts a loan; Decline says no.",
          "Sent shows the things you asked to borrow and the owner's answer.",
          "The red number in the menu shows how many are waiting for your answer.",
        ],
      },
      groups: {
        title: "Groups",
        tips: [
          "Groups are people who lend to each other, like neighbours or family.",
          "Tap a group to see its members and their items.",
          "Tap + New group to start one. You become its admin.",
        ],
      },
      group: {
        title: "Group",
        tips: [
          "Members: who is in the group and how many things they lend out.",
          "Items: everything the members own, and whether it's available. Tap one to ask to borrow it.",
          "Admins can add new members.",
        ],
      },
      groupItems: {
        title: "Group items",
        tips: [
          "Everything owned by people in your groups: things you could borrow.",
          "Tap an item to ask the owner if you can borrow it.",
          "Turn on Available only to hide things that are lent out.",
          "The green line shows which groups you share with the owner.",
        ],
      },
      profile: {
        title: "Profile",
        tips: [
          "Tap the round photo to take a new one or pick one from your library.",
          "Tap Edit profile to change your name, phone, e-mail or address.",
        ],
      },
    },
  },
} as const;
