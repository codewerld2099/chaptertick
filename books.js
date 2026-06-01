const BOOKS = [
  {
    id: "brothers-karamazov",
    title: "The Brothers Karamazov",
    author: "Fyodor Dostoevsky",
    status: "reading",
    sections: [
      {
        id: "part-1",
        title: "Part I",
        sections: [
          {
            id: "book-1",
            title: "Book I: The History of a Family",
            chapters: [
              { id: "chapter-1", title: "Chapter 1: Fyodor Pavlovitch Karamazov" },
              { id: "chapter-2", title: "Chapter 2: He Gets Rid of His Eldest Son" },
              { id: "chapter-3", title: "Chapter 3: The Second Marriage and the Second Family" },
              { id: "chapter-4", title: "Chapter 4: The Third Son, Alyosha" },
              { id: "chapter-5", title: "Chapter 5: Elders" }
            ]
          },
          {
            id: "book-2",
            title: "Book II: An Unfortunate Gathering",
            chapters: [
              { id: "chapter-1", title: "Chapter 1: They Arrive at the Monastery" },
              { id: "chapter-2", title: "Chapter 2: The Old Buffoon" },
              { id: "chapter-3", title: "Chapter 3: Peasant Women Who Have Faith" },
              { id: "chapter-4", title: "Chapter 4: A Lady of Little Faith" },
              { id: "chapter-5", title: "Chapter 5: So Be It! So Be It!" },
              { id: "chapter-6", title: "Chapter 6: Why Is Such a Man Alive?" },
              { id: "chapter-7", title: "Chapter 7: A Young Man Bent on a Career" },
              { id: "chapter-8", title: "Chapter 8: The Scandalous Scene" }
            ]
          },
          {
            id: "book-3",
            title: "Book III: The Sensualists",
            chapters: [
              { id: "chapter-1", title: "Chapter 1: In the Servants’ Quarters" },
              { id: "chapter-2", title: "Chapter 2: Lizaveta" },
              { id: "chapter-3", title: "Chapter 3: The Confession of a Passionate Heart: In Verse" },
              { id: "chapter-4", title: "Chapter 4: The Confession of a Passionate Heart: In Anecdote" },
              { id: "chapter-5", title: "Chapter 5: The Confession of a Passionate Heart: Heels Up" },
              { id: "chapter-6", title: "Chapter 6: Smerdyakov" },
              { id: "chapter-7", title: "Chapter 7: The Controversy" },
              { id: "chapter-8", title: "Chapter 8: Over the Brandy" },
              { id: "chapter-9", title: "Chapter 9: The Sensualists" },
              { id: "chapter-10", title: "Chapter 10: Both Together" },
              { id: "chapter-11", title: "Chapter 11: Another Reputation Ruined" }
            ]
          }
        ]
      },
      {
        id: "part-2",
        title: "Part II",
        sections: [
          {
            id: "book-4",
            title: "Book IV: Lacerations",
            chapters: [
              { id: "chapter-1", title: "Chapter 1: Father Ferapont" },
              { id: "chapter-2", title: "Chapter 2: At His Father’s" },
              { id: "chapter-3", title: "Chapter 3: A Meeting with the Schoolboys" },
              { id: "chapter-4", title: "Chapter 4: At the Hohlakovs’" },
              { id: "chapter-5", title: "Chapter 5: A Laceration in the Drawing-Room" },
              { id: "chapter-6", title: "Chapter 6: A Laceration in the Cottage" },
              { id: "chapter-7", title: "Chapter 7: And in the Open Air" }
            ]
          },
          {
            id: "book-5",
            title: "Book V: Pro and Contra",
            chapters: [
              { id: "chapter-1", title: "Chapter 1: The Engagement" },
              { id: "chapter-2", title: "Chapter 2: Smerdyakov with a Guitar" },
              { id: "chapter-3", title: "Chapter 3: The Brothers Make Friends" },
              { id: "chapter-4", title: "Chapter 4: Rebellion" },
              { id: "chapter-5", title: "Chapter 5: The Grand Inquisitor" },
              { id: "chapter-6", title: "Chapter 6: For Awhile a Very Obscure One" },
              { id: "chapter-7", title: "Chapter 7: It’s Always Worth While Speaking to a Clever Man" }
            ]
          },
          {
            id: "book-6",
            title: "Book VI: The Russian Monk",
            chapters: [
              { id: "chapter-1", title: "Chapter 1: Father Zossima and His Visitors" },
              { id: "chapter-2", title: "Chapter 2: The Duel" },
              { id: "chapter-3", title: "Chapter 3: Conversations and Exhortations of Father Zossima" }
            ]
          }
        ]
      },
      {
        id: "part-3",
        title: "Part III",
        sections: [
          {
            id: "book-7",
            title: "Book VII: Alyosha",
            chapters: [
              { id: "chapter-1", title: "Chapter 1: The Breath of Corruption" },
              { id: "chapter-2", title: "Chapter 2: A Critical Moment" },
              { id: "chapter-3", title: "Chapter 3: An Onion" },
              { id: "chapter-4", title: "Chapter 4: Cana of Galilee" }
            ]
          },
          {
            id: "book-8",
            title: "Book VIII: Mitya",
            chapters: [
              { id: "chapter-1", title: "Chapter 1: Kuzma Samsonov" },
              { id: "chapter-2", title: "Chapter 2: Lyagavy" },
              { id: "chapter-3", title: "Chapter 3: Gold-Mines" },
              { id: "chapter-4", title: "Chapter 4: In the Dark" },
              { id: "chapter-5", title: "Chapter 5: A Sudden Resolution" },
              { id: "chapter-6", title: "Chapter 6: I Am Coming, Too!" },
              { id: "chapter-7", title: "Chapter 7: The First and Rightful Lover" },
              { id: "chapter-8", title: "Chapter 8: Delirium" }
            ]
          },
          {
            id: "book-9",
            title: "Book IX: The Preliminary Investigation",
            chapters: [
              { id: "chapter-1", title: "Chapter 1: The Beginning of Perhotin’s Official Career" },
              { id: "chapter-2", title: "Chapter 2: The Alarm" },
              { id: "chapter-3", title: "Chapter 3: The Sufferings of a Soul, the First Ordeal" },
              { id: "chapter-4", title: "Chapter 4: The Second Ordeal" },
              { id: "chapter-5", title: "Chapter 5: The Third Ordeal" },
              { id: "chapter-6", title: "Chapter 6: The Prosecutor Catches Mitya" },
              { id: "chapter-7", title: "Chapter 7: Mitya’s Great Secret. Received with Hisses" },
              { id: "chapter-8", title: "Chapter 8: The Evidence of the Witnesses. The Babe" },
              { id: "chapter-9", title: "Chapter 9: They Carry Mitya Away" }
            ]
          }
        ]
      },
      {
        id: "part-4",
        title: "Part IV",
        sections: [
          {
            id: "book-10",
            title: "Book X: The Boys",
            chapters: [
              { id: "chapter-1", title: "Chapter 1: Kolya Krassotkin" },
              { id: "chapter-2", title: "Chapter 2: Children" },
              { id: "chapter-3", title: "Chapter 3: The Schoolboy" },
              { id: "chapter-4", title: "Chapter 4: The Lost Dog" },
              { id: "chapter-5", title: "Chapter 5: By Ilusha’s Bedside" },
              { id: "chapter-6", title: "Chapter 6: Precocity" },
              { id: "chapter-7", title: "Chapter 7: Ilusha" }
            ]
          },
          {
            id: "book-11",
            title: "Book XI: Ivan",
            chapters: [
              { id: "chapter-1", title: "Chapter 1: At Grushenka’s" },
              { id: "chapter-2", title: "Chapter 2: The Injured Foot" },
              { id: "chapter-3", title: "Chapter 3: A Little Demon" },
              { id: "chapter-4", title: "Chapter 4: A Hymn and a Secret" },
              { id: "chapter-5", title: "Chapter 5: Not You, Not You!" },
              { id: "chapter-6", title: "Chapter 6: The First Interview with Smerdyakov" },
              { id: "chapter-7", title: "Chapter 7: The Second Visit to Smerdyakov" },
              { id: "chapter-8", title: "Chapter 8: The Third and Last Interview with Smerdyakov" },
              { id: "chapter-9", title: "Chapter 9: The Devil. Ivan’s Nightmare" },
              { id: "chapter-10", title: "Chapter 10: It Was He Who Said That" }
            ]
          },
          {
            id: "book-12",
            title: "Book XII: A Judicial Error",
            chapters: [
              { id: "chapter-1", title: "Chapter 1: The Fatal Day" },
              { id: "chapter-2", title: "Chapter 2: Dangerous Witnesses" },
              { id: "chapter-3", title: "Chapter 3: The Medical Experts and a Pound of Nuts" },
              { id: "chapter-4", title: "Chapter 4: Fortune Smiles on Mitya" },
              { id: "chapter-5", title: "Chapter 5: A Sudden Catastrophe" },
              { id: "chapter-6", title: "Chapter 6: The Prosecutor’s Speech. Sketches of Character" },
              { id: "chapter-7", title: "Chapter 7: An Historical Survey" },
              { id: "chapter-8", title: "Chapter 8: A Treatise on Smerdyakov" },
              { id: "chapter-9", title: "Chapter 9: The Galloping Troika. The End of the Prosecutor’s Speech" },
              { id: "chapter-10", title: "Chapter 10: The Speech for the Defense. An Argument That Cuts Both Ways" },
              { id: "chapter-11", title: "Chapter 11: There Was No Money. There Was No Robbery" },
              { id: "chapter-12", title: "Chapter 12: And There Was No Murder Either" },
              { id: "chapter-13", title: "Chapter 13: A Corrupter of Thought" },
              { id: "chapter-14", title: "Chapter 14: The Peasants Stand Firm" }
            ]
          },
          {
            id: "epilogue",
            title: "Epilogue",
            chapters: [
              { id: "chapter-1", title: "Chapter 1: Plans for Mitya’s Escape" },
              { id: "chapter-2", title: "Chapter 2: For a Moment the Lie Becomes Truth" },
              { id: "chapter-3", title: "Chapter 3: Ilusha’s Funeral. The Speech at the Stone" }
            ]
          }
        ]
      }
    ]
  }
];
