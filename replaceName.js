console.log('AWS Name Replacer Extension Loaded');

const ACCOUNT_DIVS = 'a[data-testid="account-federation-link"]';

function waitToStart() {
  const accountList = document.querySelector(ACCOUNT_DIVS);
  if (accountList) {
    main();
  } else {
    setTimeout(waitToStart, 100);
  }
}
setTimeout(waitToStart, 1);

async function main() {
  console.log('Starting name replacement');
  const accountList = await getAccountList();
  const count = replaceNames(accountList);
  console.log(`Finished: replaced ${count} names`);
}

async function getAccountList() {
  const url = chrome.runtime.getURL('accountList.json');
  const response = await fetch(url);
  if (response.status !== 200) {
    console.error('Unable to load the account list.  Nothing will be changed');
    return [];
  }
  const jsonData = await response.json();

  return jsonData;
};

function replaceNames(accountList) {
  const accountDivs = document.querySelectorAll(ACCOUNT_DIVS);
  let count = 0;
  accountDivs.forEach(textDiv => {
    const originalText = textDiv.innerText.trim();
    const match = accountList.find(r => r.account === originalText);
    if (match) {
      const newText = `${match.name} | ${match.account}`;
      //console.log(`${originalText} => ${match.name}`);
      textDiv.innerText = newText;
      count += 1;
    }
  });
  return count;
};
