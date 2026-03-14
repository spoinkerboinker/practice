function digitalRoot(n) {
  
  let a=0;
  let n_str = n.toString();
  console.log(n);
  console.log(n_str);

  // repeat until the number is single digit
  do
  {
    a=0;
    // for [i] in n_str, add to a
    for (i=0; i<n_str.length; i++)
      {
        //console.log(Number.parseInt(n_str[i]));

        a= a+Number.parseInt(n_str[i]);
        //console.log(a);
      }
    // at end if a>10, IE more than 1 digit, 'a' should be re-summated
    n_str = a.toString();
    }
  while (a>=10);
  return a;
}