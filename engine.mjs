export const fields=['goal','tried','observed','ask'];
export const labels=['What are you trying to do?','What have you tried?','What happened instead?','What do you want help with?'];
export const example={goal:'Count how many times each word appears in a list.',tried:'I update a dictionary inside a loop, using the word as the key.',observed:'Every word has a count of 1, even words that repeat.',ask:'Where should I read the existing count before updating it?'};
export function makeCard(data) {
  const clean=fields.map(key=>typeof data?.[key]==='string'?data[key].trim().slice(0,500):'');
  const missing=fields.filter((_,i)=>!clean[i]);
  const headings=['Goal','Attempt','Observed','Question'];
  return {missing,completed:fields.length-missing.length,text:clean.map((v,i)=>v?headings[i]+': '+v:'').filter(Boolean).join('\n\n')};
}
