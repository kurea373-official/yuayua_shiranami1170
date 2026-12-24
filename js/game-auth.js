/* ゲーム別ログイン(デモ用)。このファイルは閲覧者にも読めるため、本当の保護にはサーバー側の認証が必要です。 */
(function(){
  const ACCOUNTS={
  "sudoku": {
    "id": "YPC-G101",
    "password": "E5U5zkLrQQ"
  },
  "blackjack": {
    "id": "YPC-G102",
    "password": "nf8p4m8kz6"
  },
  "minesweeper": {
    "id": "YPC-G103",
    "password": "Nq6jZUGXex"
  },
  "othello": {
    "id": "YPC-G104",
    "password": "deqZ8MjBqi"
  },
  "number-guess": {
    "id": "YPC-G105",
    "password": "3waEsLHjSn"
  },
  "number-guess-1000": {
    "id": "YPC-G106",
    "password": "3cQMGSsjZS"
  },
  "number-guess-10000": {
    "id": "YPC-G107",
    "password": "YAVhJbFyRE"
  },
  "idaline-travel": {
    "id": "YPC-G108",
    "password": "ShyxQAFy7Y"
  },
  "sig-project": {
    "id": "YPC-G109",
    "password": "rECEDNDCpH"
  },
  "digital-staff": {
    "id": "YPC-G110",
    "password": "yYf2t9ipJ9"
  },
  "train-simulator": {
    "id": "YPC-G111",
    "password": "kWyswWZTC5"
  }
};
  const key=slug=>'ypc_game_access_'+slug;
  window.YPC_GAME_AUTH={
    account:slug=>ACCOUNTS[slug],
    isAuthenticated:slug=>sessionStorage.getItem(key(slug))==='granted',
    authenticate(slug,id,password){
      const a=ACCOUNTS[slug];
      if(a&&id===a.id&&password===a.password){sessionStorage.setItem(key(slug),'granted');return true;}
      return false;
    }
  };
})();
