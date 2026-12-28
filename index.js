const sqlite = require("node:sqlite");
const fs = require("node:fs");
const fetch = require("node-fetch");
const readline = require("readline");

const db = new sqlite.DatabaseSync("./movies.sql");
database.exec(`
    CREATE TABLE movies(
      scanned INTEGER PRIMARY KEY,
      title TEXT,
      year REAL,
      genre TEXT,
      director TEXT,
      imdb TEXT
    )
  `);
const put = db.prepare("INSERT INTO movies (scanned, title, year, genre, director, imdb) VALUES (?, ?, ?, ?, ?, ?)");

const read = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function getUPC(){
  return new Promise((resolve)=>{
    read.question("input upc (C to cancel): ", (answer)=>{
      resolve(answer);
    });
  });
};

async function getPageData(upc){
  const fullPage = await fetch(
    `https://api.upcitemdb.com/prod/trial/lookup?upc=${upc}`
  );
  const body = await fullPage.json();
  console.log(body);
};

async function inputLoop(){
  let input = await getUPC();
  while(input != "C"){
    getPageData(input);
    input = await getUPC();
  };
  read.close();
};

inputLoop();
