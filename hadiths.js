// Complete the Wisdom - Hadith Data

const KIDS_HADITHS = {
    "kindness": {
        "name": "Kindness & Sharing",
        "emoji": "\ud83d\udc95",
        "color": "#FF6B9D",
        "hadiths": [
            {
                "text": "Putting others first is the highest goodness.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "goodness",
                "options": [
                    "acting",
                    "dries",
                    "goodness",
                    "highest"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u064c\u0651 \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u0625\u0650\u064a\u062b\u0627\u0631\u064f \u0623\u0639\u0644\u064e\u0649 \u0627\u0644\u0645\u064e\u0643\u0627\u0631\u0650\u0645\u0650.",
                "englishOriginal": "Imam Ali (AS) said, 'Self-sacrifice is the highest of virtues.'"
            },
            {
                "text": "Putting others first is the best kindness and the highest level of faith.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "kindness",
                "options": [
                    "There",
                    "look",
                    "they",
                    "kindness"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u064c\u0651 \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u0625\u0650\u064a\u062b\u0627\u0631\u064f \u0623\u062d\u0633\u064e\u0646\u064f \u0627\u0644\u0625\u0650\u062d\u0633\u0627\u0646\u0650 \u060c \u0648\u0623\u0639\u0644\u0649\u200f \u0645\u064e\u0631\u0627\u062a\u0650\u0628\u0650 \u0627\u0644\u0625\u0650\u064a\u0645\u0627\u0646\u0650.",
                "englishOriginal": "Imam Ali (AS) said, 'Self-sacrifice is the best kindness and the highest rank of belief.'"
            },
            {
                "text": "The best kind of generosity is putting others first.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "generosity",
                "options": [
                    "generosity",
                    "someone",
                    "good",
                    "into"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u064c\u0651 \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0623\u0641\u0636\u064e\u0644\u064f \u0627\u0644\u0633\u064e\u0651\u062e\u0627\u0621\u0650 \u0627\u0644\u0625\u0650\u064a\u062b\u0627\u0631\u064f.",
                "englishOriginal": "Imam Ali (AS) said, 'The best form of generosity is self-sacrifice.'"
            },
            {
                "text": "The Prophet (SAWA) never ate his fill for three days in a row... but he used to put others before himself.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "Prophet",
                "options": [
                    "those",
                    "Make",
                    "Prophet",
                    "clothes"
                ],
                "arabic": "\u062a\u0646\u0628\u064a\u0647 \u0627\u0644\u062e\u0648\u0627\u0637\u0631 \u0639\u0646 \u0639\u0627\u0626\u0634\u0629 : \u0645\u0627 \u0634\u064e\u0628\u0650\u0639\u064e \u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 \u062b\u064e\u0644\u0627\u062b\u0629\u064e \u0623\u064a\u0651\u0627\u0645\u064d \u0645\u064f\u062a\u064e\u0648\u0627\u0644\u064a\u0629\u064d \u062d\u062a\u0651\u0649\u200f \u0641\u0627\u0631\u064e\u0642\u064e \u0627\u0644\u062f\u064f\u0651\u0646\u064a\u0627 \u0648\u0644\u064e\u0648 \u0634\u0627\u0621\u064e \u0644\u064e\u0634\u064e\u0628\u0650\u0639\u064e \u060c \u0648\u0644\u0643\u0646\u064e\u0651\u0647\u064f \u0643\u0627\u0646\u064e \u064a\u064f\u0624\u0652\u062b\u0650\u0631\u064f \u0639\u0644\u0649\u200f \u0646\u064e\u0641\u0652\u0633\u0650\u0647\u0650",
                "englishOriginal": "Aisha narrated, 'The Prophet (SAWA) had never spent three consecutive days having eaten to his full until he left this world, although he could have, had he wanted to; but he used to place others before himself.'"
            },
            {
                "text": "Ali (AS) bought a coat that he liked, but he gave it away to the poor.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "bought",
                "options": [
                    "first",
                    "make",
                    "bought",
                    "Clemency"
                ],
                "arabic": "\u0645\u062c\u0645\u0639 \u0627\u0644\u0628\u064a\u0627\u0646 \u0639\u0646 \u0623\u0628\u064a \u0627\u0644\u0637\u0641\u064a\u0644 : \u0627\u0634\u062a\u064e\u0631\u0649\u200f \u0639\u0644\u064a\u064c\u0651 \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 \u062b\u064e\u0648\u0628\u0627\u064b \u060c \u0641\u0623\u0639\u062c\u064e\u0628\u064e\u0647\u064f \u0641\u062a\u064e\u0635\u062f\u064e\u0651\u0642\u064e \u0628\u0647\u0650",
                "englishOriginal": "Abu al-Tufayl narrated, 'Ali (AS) bought a gown, which he liked, but he gave it away in charity.'"
            },
            {
                "text": "Being unfair to a worker with their pay is a big sin.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "unfair",
                "options": [
                    "three",
                    "never",
                    "unfair",
                    "debt"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0638\u064f\u0644\u0645\u064f \u0627\u0644\u0623\u062c\u0650\u064a\u0631\u0650 \u0623\u062c\u0631\u064e\u0647\u064f \u0645\u0650\u0646 \u0627\u0644\u0643\u0628\u0627\u0626\u0631\u0650",
                "englishOriginal": "The Prophet (SAWA) said, 'Wronging the worker in his wage is a grave sin.'"
            },
            {
                "text": "Give the worker their pay before their sweat dries.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "worker",
                "options": [
                    "bought",
                    "down",
                    "heart",
                    "worker"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0623\u0639\u0637\u064f\u0648\u0627 \u0627\u0644\u0623\u062c\u064a\u0631\u064e \u0623\u062c\u0631\u064e\u0647\u064f \u0642\u064e\u0628\u0644\u064e \u0623\u0646\u0652 \u064a\u064e\u062c\u0650\u0641\u064e\u0651 \u0639\u064e\u0631\u064e\u0642\u064f\u0647\u064f",
                "englishOriginal": "The Prophet (SAWA) said, 'Give the worker his wage before his sweat dries up.'"
            },
            {
                "text": "Stop hurting others, for this is a charity to yourself.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "yourself",
                "options": [
                    "forbidden",
                    "decoration",
                    "yourself",
                    "brothers"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0643\u064f\u0641\u064e\u0651 \u0623\u0630\u0627\u0643\u064e \u0639\u0646\u0650 \u0627\u0644\u0646\u0651\u0627\u0633\u0650 \u061b \u0641\u0625\u0646\u0651\u0647\u064f \u0635\u064e\u062f\u064e\u0642\u0629\u064c \u062a\u064e\u0635\u0651\u062f\u064e\u0651\u0642\u064f \u0628\u0647\u0627 \u0639\u064e\u0644\u0649\u200f \u0646\u064e\u0641\u0652\u0633\u0650\u0643\u064e",
                "englishOriginal": "The Prophet (SAWA) said, 'Abstain from harming others for this is your charity towards yourself.'"
            },
            {
                "text": "The good people have won! Do you know who they are? They are the ones who don't even hurt small ants.",
                "speaker": "Imam al-Sadiq (AS)",
                "blankWord": "people",
                "options": [
                    "never",
                    "know",
                    "heart",
                    "people"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0627\u0644\u0635\u0651\u0627\u062f\u0642\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0641\u0627\u0632 \u0648\u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0627\u0644\u0623\u0628\u0631\u0627\u0631\u064f \u060c \u0623\u062a\u062f\u0631\u064a \u0645\u064e\u0646 \u0647\u064f\u0645\u061f \u0647\u064f\u0645\u064f \u0627\u0644\u0651\u0630\u064a\u0646\u064e \u0644\u0627 \u064a\u064f\u0624\u0630\u064f\u0648\u0646\u064e \u0627\u0644\u0630\u064e\u0651\u0631\u064e\u0651",
                "englishOriginal": "Imam al-Sadiq (AS) said, 'By Allah, the righteous have won indeed! Do not you who they are? They are the ones who do not even harm small ants.'"
            },
            {
                "text": "Blessings are in three things: eating together, Tharid, and Suhur.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "Blessings",
                "options": [
                    "good",
                    "Blessings",
                    "hope",
                    "stop"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0627\u0644\u0628\u064e\u0631\u064e\u0643\u0629\u064f \u0641\u064a \u062b\u0644\u0627\u062b\u0629\u064d : \u0627\u0644\u062c\u064e\u0645\u0627\u0639\u0629\u0650 \u0648\u0627\u0644\u062b\u064e\u0651\u0631\u064a\u062f\u0650 \u0648\u0627\u0644\u0633\u064e\u0651\u062d\u064f\u0648\u0631\u0650",
                "englishOriginal": "The Prophet (SAWA) said, 'Blessings are in three things: a gathering, tharid [a type of food], and suhur [pre-dawn meal].'"
            },
            {
                "text": "The best believer is the one who is loved by other believers, and there is no good in someone who doesn't like others and isn't liked by them.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "believers",
                "options": [
                    "believer",
                    "Clemency",
                    "believers",
                    "brother"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u062e\u064e\u064a\u0652\u0631\u064f \u0627\u0644\u0645\u064f\u0624\u0652\u0645\u0650\u0646\u0650\u064a\u0646\u064e \u0645\u064e\u0646\u0652 \u0643\u064e\u0627\u0646\u064e \u0645\u064e\u0623\u0652\u0644\u064e\u0641\u064e\u0629\u064b \u0644\u0650\u0644\u0652\u0645\u064f\u0624\u0652\u0645\u0650\u0646\u0650\u064a\u0646\u064e \u060c \u0648\u064e\u0644\u064e\u0627 \u062e\u064e\u064a\u0652\u0631\u064e \u0641\u0650\u064a\u0652\u0645\u064e\u0646\u0652 \u0644\u064e\u0627 \u064a\u064f\u0624\u0644\u064e\u0641\u064f \u0648\u064e\u0644\u064e\u0627 \u064a\u064e\u0623\u0644\u064e\u0641\u064f",
                "englishOriginal": "The Prophet (SAWA) said, 'The best of the believers is the one who is loved by the believers, and there is no good to be found in someone who does not like others nor is he liked by them.'"
            },
            {
                "text": "It is to worship Allah as if you can see Him.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "worship",
                "options": [
                    "hurting",
                    "Allah",
                    "worship",
                    "manners"
                ],
                "arabic": "\u0627\u0644\u0646\u0651\u064e\u0628\u064a\u0651\u064e \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 ... \u0639\u0646\u0650 \u0627\u0644\u0625\u062d\u0652\u0633\u0627\u0646\u0650 \u060c \u0641\u0642\u0627\u0644\u064e : \u0623\u0646\u0652 \u062a\u064e\u0639\u0628\u064f\u062f\u064e \u0627\u0644\u0644\u0651\u064e\u0647\u064e \u0643\u0623\u0646\u0651\u064e\u0643\u064e \u062a\u064e\u0631\u0627\u0647\u064f",
                "englishOriginal": "The Prophet (SAWA) said about good-doing: 'It is to worship Allah as if you see Him.'"
            },
            {
                "text": "Hearts are made to love those who are good to them.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "Hearts",
                "options": [
                    "easy",
                    "manners",
                    "Hearts",
                    "clothe"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u062c\u064f\u0628\u0650\u0644\u064e\u062a\u0650 \u0627\u0644\u0642\u064f\u0644\u0648\u0628\u064f \u0639\u0644\u0649\u200f \u062d\u064f\u0628\u0651\u0650 \u0645\u064e\u0646 \u0623\u062d\u0633\u064e\u0646\u064e \u0625\u0644\u064e\u064a\u0647\u0627",
                "englishOriginal": "The Prophet (SAWA) said, 'The hearts have been predisposed to love those who do good to them.'"
            },
            {
                "text": "Do good to the one who treated you badly.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "treated",
                "options": [
                    "treated",
                    "manners",
                    "believer",
                    "deed"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0623\u062d\u0652\u0633\u0650\u0646\u0652 \u0625\u0644\u0649\u200f \u0645\u064e\u0646 \u0623\u0633\u0627\u0621\u064e \u0625\u0644\u064e\u064a\u0643\u064e",
                "englishOriginal": "The Prophet (SAWA) said, 'Do good unto the one who has wronged you.'"
            },
            {
                "text": "Among the rights of a believer upon his brother is to feed him when hungry, clothe him, solve his problems, and pay his debt.",
                "speaker": "1668. Imam al-Baqir (AS)",
                "blankWord": "believer",
                "options": [
                    "like",
                    "believer",
                    "They",
                    "deed"
                ],
                "arabic": "1668. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0627\u0644\u0628\u0627\u0642\u0631\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0645\u0650\u0646 \u062d\u0642\u0651\u0650 \u0627\u0644\u0645\u0624\u0645\u0646\u0650 \u0639\u0644\u0649\u200f \u0623\u062e\u064a\u0647\u0650 \u0627\u0644\u0645\u0624\u0645\u0646\u0650 \u0623\u0646 \u064a\u064f\u0634\u0652\u0628\u0650\u0639\u064e \u062c\u064e\u0648\u0652\u0639\u064e\u062a\u064e\u0647\u064f \u060c \u0648\u064a\u064f\u0648\u0627\u0631\u064a\u064e \u0639\u064e\u0648\u0631\u064e\u062a\u064e\u0647\u064f \u060c \u0648\u064a\u064f\u0641\u0631\u0651\u0650\u062c\u064e \u0639\u064e\u0646\u0647\u064f \u0643\u064f\u0631\u0652\u0628\u064e\u062a\u0647\u064f \u060c \u0648\u064a\u064e\u0642\u0652\u0636\u064a\u064e \u062f\u064e\u064a\u0652\u0646\u064e\u0647\u064f \u060c \u0641\u0625\u0630\u0627 \u0645\u0627\u062a\u064e \u062e\u064e\u0644\u064e\u0641\u064e\u0647\u064f \u0641\u064a \u0623\u0647\u0644\u0650\u0647\u0650 \u0648\u0648\u064f\u0644\u062f\u0650\u0647\u0650",
                "englishOriginal": "1668. Imam al-Baqir (AS) said, 'Among the rights of the believer upon his fellow believing brother is to satisfy his hunger, cover his body, solve his problems, pay his debt, and when he dies, to substitute him in his family and his children.'"
            },
            {
                "text": "The easiest right is to want for your brother what you want for yourself.",
                "speaker": "1673. Imam al-Sadiq (AS)...",
                "blankWord": "yourself",
                "options": [
                    "yourself",
                    "unfairly",
                    "that",
                    "Give"
                ],
                "arabic": "1673. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0627\u0644\u0635\u0651\u0627\u062f\u0642\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 ... : \u0623\u064a\u0652\u0633\u064e\u0631\u064f \u062d\u0642\u0651\u064d \u0645\u0650\u0646\u0647\u0627 \u0623\u0646\u0652 \u062a\u064f\u062d\u0650\u0628\u0651\u064e \u0644\u064e\u0647\u064f \u0645\u0627 \u062a\u064f\u062d\u0650\u0628\u0651\u064f \u0644\u0646\u064e\u0641\u0652\u0633\u0650\u0643\u064e \u060c \u0648\u062a\u064e\u0643\u0652\u0631\u064e\u0647\u064e \u0644\u064e\u0647\u064f \u0645\u0627 \u062a\u064e\u0643\u0652\u0631\u064e\u0647\u064f \u0644\u0646\u064e\u0641\u0652\u0633\u0650\u0643\u064e",
                "englishOriginal": "1673. Imam al-Sadiq (AS)... said, 'The simplest right from among them is to love for him what you love for yourself, and to dislike for him what you dislike for yourself.'"
            },
            {
                "text": "Hoarding [keeping everything for yourself] is a bad habit.",
                "speaker": "1679. Imam Ali (AS)",
                "blankWord": "everything",
                "options": [
                    "best",
                    "Holding",
                    "everything",
                    "Good"
                ],
                "arabic": "1679. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u0627\u062d\u0652\u062a\u0650\u0643\u0627\u0631\u064f \u0631\u064e\u0630\u064a\u0644\u064e\u0629\u064c",
                "englishOriginal": "1679. Imam Ali (AS) said, 'Hoarding is a vice.'"
            },
            {
                "text": "There is no good in hoarding that hurts people and raises prices.",
                "speaker": "1683. Imam Ali (AS)",
                "blankWord": "hoarding",
                "options": [
                    "hoarding",
                    "their",
                    "your",
                    "good"
                ],
                "arabic": "1683. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0643\u064f\u0644\u0651\u064f \u062d\u064f\u0643\u0652\u0631\u064e\u0629\u064d \u062a\u064e\u0636\u064f\u0631\u0651\u064f \u0628\u0627\u0644\u0646\u0651\u0627\u0633\u0650 \u0648\u062a\u064f\u063a\u0652\u0644\u064a \u0627\u0644\u0633\u0651\u0650\u0639\u0652\u0631\u064e \u0639\u0644\u064e\u064a\u0647\u0650\u0645 \u0641\u0644\u0627 \u062e\u064e\u064a\u0631\u064e \u0641\u064a\u0647\u0627",
                "englishOriginal": "1683. Imam Ali (AS) said, 'There is no good in any act of hoarding, that brings loss to the people and inflates the prices for them.'"
            }
        ]
    },
    "brotherhood": {
        "name": "Brotherhood & Friends",
        "emoji": "\ud83e\udd1d",
        "color": "#6B5BFF",
        "hadiths": [
            {
                "text": "You can have a brother that your mother didn't give birth to.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "brother",
                "options": [
                    "brother",
                    "days",
                    "without",
                    "your"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u064c\u0651 \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0631\u064f\u0628\u064e\u0651 \u0623\u062e\u064d \u0644\u064e\u0645 \u062a\u064e\u0644\u0650\u062f\u0652\u0647\u064f \u0627\u064f\u0645\u064f\u0651\u0643\u064e",
                "englishOriginal": "Imam Ali (AS) said, 'Many a brother was not given birth by your own mother.'"
            },
            {
                "text": "Try to have many brothers [friends].",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "brothers",
                "options": [
                    "brothers",
                    "look",
                    "long",
                    "like"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0627\u0633\u062a\u0643\u0652\u062b\u0650\u0631\u0648\u0627 \u0645\u0650\u0646 \u0627\u0644\u0625\u062e\u0648\u0627\u0646\u0650",
                "englishOriginal": "The Prophet (SAWA) said, 'Seek to increase your brothers [i.e. believing friends].'"
            },
            {
                "text": "The best of you are those with the best character, who like others and are liked.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "character",
                "options": [
                    "character",
                    "asked",
                    "There",
                    "advice"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647: \u062e\u0650\u064a\u064e\u0627\u0631\u064f\u0643\u064f\u0645\u0652 \u0623\u062d\u0627\u0633\u0650\u0646\u064f\u0643\u064f\u0645\u0652 \u0623\u062e\u0652\u0644\u064e\u0627\u0642\u0627\u064b \u060c \u0627\u0644\u0651\u0630\u0650\u064a\u0646\u064e \u064a\u064e\u0623\u0644\u064e\u0641\u064f\u0648\u0646\u064e \u0648\u064e\u064a\u064f\u0624\u0644\u064e\u0641\u064f\u0648\u0646\u064e",
                "englishOriginal": "The Prophet (SAWA) said, 'The best among you are the ones who have the best moral traits, those who like others and are well-liked.'"
            },
            {
                "text": "My people will continue to be good as long as they love each other and are trustworthy.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "trustworthy",
                "options": [
                    "trustworthy",
                    "hungry",
                    "first",
                    "regret"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0644\u0627 \u062a\u064e\u0632\u0627\u0644\u064f \u0627\u064f\u0645\u0651\u062a\u064a \u0628\u0650\u062e\u064e\u064a\u0652\u0631\u064d \u0645\u0627 \u062a\u064e\u062d\u0627\u0628\u064f\u0651\u0648\u0627 \u0648\u0623\u062f\u064e\u0651\u0648\u0627 \u0627\u0644\u0623\u0645\u0627\u0646\u064e\u0629\u064e",
                "englishOriginal": "The Prophet (SAWA) said, 'My nation will continue to thrive as long as they love each other and deliver the trust.'"
            },
            {
                "text": "Whoever does a lot of good, his friends will love him.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "Whoever",
                "options": [
                    "controlling",
                    "like",
                    "body",
                    "Whoever"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645: \u0645\u064e\u0646 \u0643\u064e\u062b\u064f\u0631\u064e \u0625\u062d\u0652\u0633\u0627\u0646\u064f\u0647\u064f \u0623\u062d\u064e\u0628\u0651\u064e\u0647\u064f \u0625\u062e\u0652\u0648\u0627\u0646\u064f\u0647\u064f.",
                "englishOriginal": "Imam Ali (AS) said, 'He whose good-doing is much his brethren will love him.'"
            }
        ]
    },
    "goodManners": {
        "name": "Good Manners",
        "emoji": "\u2728",
        "color": "#00C9A7",
        "hadiths": [
            {
                "text": "Good manners are what make a person perfect.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "manners",
                "options": [
                    "manners",
                    "controlling",
                    "everything",
                    "your"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u064c\u0651 \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u0623\u062f\u0628\u064f \u0643\u0645\u0627\u0644\u064f \u0627\u0644\u0631\u064e\u0651\u062c\u064f\u0644\u0650",
                "englishOriginal": "Imam Ali (AS) said, 'Good manners are the perfection of man.'"
            },
            {
                "text": "The best thing parents leave for their children is good manners.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "children",
                "options": [
                    "than",
                    "children",
                    "worker",
                    "others"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u064c\u0651 \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u062e\u064a\u0631\u064f \u0645\u0627 \u0648\u064e\u0631\u0651\u062b\u064e \u0627\u0644\u0622\u0628\u0627\u0621\u064f \u0627\u0644\u0623\u0628\u0646\u0627\u0621\u064e \u0627\u0644\u0623\u062f\u0628\u064f",
                "englishOriginal": "Imam Ali (AS) said, 'The best inheritance parents bequeath their progeny are good manners.'"
            },
            {
                "text": "People need good manners more than gold and silver.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "manners",
                "options": [
                    "their",
                    "manners",
                    "humble",
                    "highest"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u064c\u0651 \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0625\u0646\u0651 \u0627\u0644\u0646\u0651\u0627\u0633\u064e \u0625\u0644\u0649 \u0635\u0627\u0644\u062d\u0650 \u0627\u0644\u0623\u062f\u0628\u0650 \u0623\u062d\u0652\u0648\u064e\u062c\u064f \u0645\u0650\u0646\u0647\u064f\u0645 \u0625\u0644\u0649\u200f \u0627\u0644\u0641\u0650\u0636\u0651\u0629\u0650 \u0648\u0627\u0644\u0630\u064e\u0651\u0647\u064e\u0628\u0650",
                "englishOriginal": "Imam Ali (AS) said, 'People need good manners more than gold and silver.'"
            },
            {
                "text": "Good manners are your decoration.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "decoration",
                "options": [
                    "SAWA",
                    "your",
                    "decoration",
                    "bought"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u064c\u0651 \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0632\u0650\u064a\u0646\u062a\u064f\u0643\u064f\u0645 \u0627\u0644\u0623\u062f\u0628\u064f",
                "englishOriginal": "Imam Ali (AS) said, 'Good manners are your adornment.'"
            },
            {
                "text": "Respect your children and improve their manners.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "children",
                "options": [
                    "good",
                    "does",
                    "children",
                    "unfairly"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0623\u0643\u0631\u0650\u0645\u064f\u0648\u0627 \u0623\u0648\u0644\u0627\u062f\u064e\u0643\u064f\u0645 \u0648\u0623\u062d\u0652\u0633\u0650\u0646\u0648\u0627 \u0622\u062f\u0627\u0628\u064e\u0647\u064f\u0645",
                "englishOriginal": "The Prophet (SAWA) said, 'Honour your children and refine their manners.'"
            },
            {
                "text": "Food is complete when it has four things: it is Halal, many hands share it, Allah's name is said at the start, and He is praised at the end.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "complete",
                "options": [
                    "fruit",
                    "complete",
                    "make",
                    "manners"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0627\u0644\u0637\u064e\u0651\u0639\u0627\u0645\u064f \u0625\u0630\u0627 \u062c\u064f\u0645\u0650\u0639\u064e \u0641\u064a\u0647\u0650 \u0623\u0631\u0628\u064e\u0639\u064f \u062e\u0650\u0635\u0627\u0644\u064d \u0641\u064e\u0642\u064e\u062f \u062a\u064e\u0645\u064e\u0651 ... \u0623\u0646 \u064a\u064e\u0643\u0648\u0646\u064e \u0645\u0650\u0646 \u062d\u064e\u0644\u0627\u0644\u064d\u060c \u0648\u0623\u0646 \u062a\u064e\u0643\u062b\u064f\u0631\u064e \u0627\u0644\u0623\u064a\u062f\u064a \u0639\u064e\u0644\u064e\u064a\u0647\u0650\u060c \u0648\u0623\u0646 \u064a\u064f\u0630\u0652\u0643\u064e\u0631\u064e \u0627\u0633\u0645\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0641\u064a \u0623\u0648\u064e\u0651\u0644\u0650\u0647\u0650 \u060c \u0648\u064a\u064f\u062d\u0652\u0645\u064e\u062f\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0641\u064a \u0622\u062e\u0650\u0631\u0650\u0647\u0650",
                "englishOriginal": "The Prophet (SAWA) said, 'Food becomes complete when it has four qualities: it is lawful, many hands share it, Allah's name is mentioned at the beginning, and He is praised at its end.'"
            },
            {
                "text": "Hope is a mercy for my people; without hope no mother would nurse her child, and no one would plant a tree.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "without",
                "options": [
                    "they",
                    "There",
                    "does",
                    "without"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0627\u0644\u0623\u0645\u0644\u064f \u0631\u064e\u062d\u0645\u0629\u064c \u0644\u0650\u0627\u064f\u0645\u0651\u062a\u064a \u060c \u0648\u0644\u064e\u0648\u0652\u0644\u0627 \u0627\u0644\u0623\u0645\u0644\u064f \u0645\u0627 \u0623\u0631\u0652\u0636\u064e\u0639\u064e\u062a\u0652 \u0648\u0627\u0644\u0650\u062f\u064e\u0629\u064c \u0648\u064e\u0644\u064e\u062f\u064e\u0647\u0627\u060c \u0648\u0644\u0627 \u063a\u064e\u0631\u064e\u0633\u064e \u063a\u0627\u0631\u0650\u0633\u064c \u0634\u064e\u062c\u064e\u0631\u0627\u064b",
                "englishOriginal": "The Prophet (SAWA) said, 'Expectation is a mercy for my community; without expectation no mother would nurse her child, nor would anyone plant a tree.'"
            },
            {
                "text": "Hope is a friendly companion.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "companion",
                "options": [
                    "than",
                    "Halal",
                    "helper",
                    "companion"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u064c\u0651 \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u0623\u0645\u0644\u064f \u0631\u064e\u0641\u064a\u0642\u064c \u0645\u064f\u0624\u0652\u0646\u0650\u0633\u064c",
                "englishOriginal": "Imam Ali (AS) said, 'Expectation is an amiable companion.'"
            },
            {
                "text": "The best of my people are those who are patient when treated badly, forgive when they are wronged, and are patient when hurt.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "patient",
                "options": [
                    "good",
                    "patient",
                    "Being",
                    "fruit"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u062e\u064e\u064a\u0652\u0631\u064f \u0627\u064f\u0645\u0651\u062a\u064a \u0645\u064e\u0646 \u0625\u0630\u0627 \u0633\u064f\u0641\u0650\u0647\u064e \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652 \u0627\u062d\u0652\u062a\u064e\u0645\u064e\u0644\u0648\u0627 \u060c \u0648\u0625\u0630\u0627 \u062c\u064f\u0646\u0650\u064a\u064e\u200f\u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652 \u063a\u064e\u0641\u064e\u0631\u0648\u0627\u060c \u0648\u0625\u0630\u0627 \u0627\u064f\u0648\u0630\u064f\u0648\u0627 \u0635\u064e\u0628\u064e\u0631\u0648\u0627",
                "englishOriginal": "The Prophet (SAWA) said, 'The best of my community are those who when treated foolishly are tolerant, and when wronged they forgive, and when they are hurt are patient.'"
            },
            {
                "text": "If you want good qualities, stay away from forbidden things.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "qualities",
                "options": [
                    "from",
                    "habit",
                    "whether",
                    "qualities"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0625\u0630\u0627 \u0631\u064e\u063a\u0650\u0628\u0652\u062a\u064e \u0641\u064a \u0627\u0644\u0645\u064e\u0643\u0627\u0631\u0650\u0645\u0650 \u0641\u0627\u062c\u0652\u062a\u064e\u0646\u0650\u0628\u0650 \u0627\u0644\u0645\u064e\u062d\u0627\u0631\u0650\u0645\u064e",
                "englishOriginal": "Imam Ali (AS) said, 'If you wish for noble traits, then avoid the prohibited things.'"
            },
            {
                "text": "One of the best qualities is staying away from forbidden things.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "qualities",
                "options": [
                    "forbidden",
                    "holding",
                    "hurts",
                    "qualities"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0645\u0650\u0646 \u0623\u062d\u0652\u0633\u064e\u0646\u0650 \u0627\u0644\u0645\u064e\u0643\u0627\u0631\u0650\u0645\u0650 \u062a\u064e\u062c\u064e\u0646\u0651\u064f\u0628\u064f \u0627\u0644\u0645\u064e\u062d\u0627\u0631\u0650\u0645\u0650",
                "englishOriginal": "Imam Ali (AS) said, 'One of the best noble traits is the avoidance of prohibited things.'"
            },
            {
                "text": "Planning before acting saves you from regret.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "Planning",
                "options": [
                    "Planning",
                    "silver",
                    "hurting",
                    "tell"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u062a\u0651\u064e\u062f\u0652\u0628\u064a\u0631\u064f \u0642\u064e\u0628\u0644\u064e \u0627\u0644\u0639\u064e\u0645\u0644\u0650 \u064a\u064f\u0624\u0652\u0645\u0650\u0646\u064f\u0643\u064e \u0645\u0650\u0646 \u0627\u0644\u0646\u0651\u064e\u062f\u064e\u0645\u0650",
                "englishOriginal": "Imam Ali (AS) said, 'Planning before action will preserve you from regret.'"
            },
            {
                "text": "The smartest person is the one who thinks about what happens next.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "smartest",
                "options": [
                    "another",
                    "start",
                    "strongest",
                    "smartest"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0623\u0639\u0652\u0642\u064e\u0644\u064f \u0627\u0644\u0646\u0651\u0627\u0633\u0650 \u0623\u0646\u0652\u0638\u064e\u0631\u064f\u0647\u064f\u0645 \u0641\u064a \u0627\u0644\u0639\u064e\u0648\u0627\u0642\u0650\u0628\u0650",
                "englishOriginal": "Imam Ali (AS) said, 'The most intelligent of people is he who looks further into the consequences.'"
            },
            {
                "text": "Being wise means thinking about the results and asking smart people for advice.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "thinking",
                "options": [
                    "Wisdom",
                    "There",
                    "thinking",
                    "manners"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u062d\u064e\u0632\u0645\u064f \u0627\u0644\u0646\u0651\u064e\u0638\u064e\u0631\u064f \u0641\u064a \u0627\u0644\u0639\u064e\u0648\u0627\u0642\u0650\u0628\u0650 \u060c \u0648\u0645\u064f\u0634\u0627\u0648\u064e\u0631\u064e\u0629\u064f \u0630\u064e\u0648\u064a \u0627\u0644\u0639\u064f\u0642\u0648\u0644\u0650",
                "englishOriginal": "Imam Ali (AS) said, 'Prudence is careful consideration of the consequences and consultation of people of reason.'"
            },
            {
                "text": "Washing clothes takes away sadness and worry.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "Washing",
                "options": [
                    "times",
                    "Washing",
                    "Allah",
                    "truth"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u063a\u064e\u0633\u0652\u0644\u064f \u0627\u0644\u062b\u0651\u0650\u064a\u0627\u0628\u0650 \u064a\u064f\u0630\u0647\u0650\u0628\u064f \u0627\u0644\u0647\u064e\u0645\u0651\u064e \u0648\u0627\u0644\u062d\u064f\u0632\u0646\u064e",
                "englishOriginal": "Imam Ali (AS) said, 'Washing clothes takes away worry and sorrow.'"
            },
            {
                "text": "Saying 'There is no power except with Allah' cures ninety-nine problems, the smallest is worry.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "problems",
                "options": [
                    "jealous",
                    "manners",
                    "problems",
                    "will"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0642\u064e\u0648\u0644\u064f : \u00ab\u0644\u0627 \u062d\u064e\u0648\u0644\u064e \u0648\u0644\u0627 \u0642\u064f\u0648\u0651\u0629\u064e \u0625\u0644\u0651\u0627 \u0628\u0627\u0644\u0644\u0651\u064e\u0647\u0650\u00bb \u0641\u064a\u0647\u0650 \u0634\u0650\u0641\u0627\u0621\u064c \u0645\u0650\u0646 \u062a\u0650\u0633\u0639\u064e\u0629\u064d \u0648\u062a\u0650\u0633\u0652\u0639\u064a\u0646\u064e \u062f\u0627\u0621\u064b \u060c \u0623\u062f\u0652\u0646\u0627\u0647\u0627 \u0627\u0644\u0647\u064e\u0645\u0651\u064f",
                "englishOriginal": "The Prophet (SAWA) said, 'There is remedy in the statement \u201cThere is no might or power save in Allah\u201d (la hawla wa la quwwata illa billah) for ninety-nine ailments, the least of them being anxiety.'"
            },
            {
                "text": "Check your own actions before you are checked by others.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "actions",
                "options": [
                    "believers",
                    "Stop",
                    "even",
                    "actions"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u062d\u0627\u0633\u0650\u0628\u0648\u0627 \u0623\u0646\u0652\u0641\u064f\u0633\u064e\u0643\u064f\u0645 \u0642\u064e\u0628\u0644\u064e \u0623\u0646\u0652 \u062a\u064f\u062d\u0627\u0633\u064e\u0628\u0648\u0627",
                "englishOriginal": "The Prophet (SAWA) said, 'Take account of your selves before you are held to account.'"
            },
            {
                "text": "Anyone who says 'Bismillah' on food will not be asked about that food.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "Bismillah",
                "options": [
                    "what",
                    "lost",
                    "Bismillah",
                    "else"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0645\u064e\u0646 \u0630\u064e\u0643\u064e\u0631\u064e \u0627\u0633\u0645\u064e \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0639\u0644\u0649\u200f \u0627\u0644\u0637\u0651\u064e\u0639\u0627\u0645\u0650 \u0644\u064e\u0645 \u064a\u064f\u0633\u0623\u0644\u0652 \u0639\u0646 \u0646\u064e\u0639\u064a\u0645\u0650 \u0630\u0644\u0643\u064e \u0627\u0644\u0637\u0651\u064e\u0639\u0627\u0645\u0650 \u0623\u0628\u062f\u0627\u064b",
                "englishOriginal": "Imam Ali (AS) said, 'Whoever utters the name of Allah on some food that he eats will never be asked [to account for] the bounty of that food.'"
            },
            {
                "text": "Improve your character, and Allah will make your judgment easy.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "character",
                "options": [
                    "just",
                    "character",
                    "kindness",
                    "family"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u062d\u064e\u0633\u0651\u0650\u0646\u0652 \u062e\u064f\u0644\u0642\u064e\u0643\u064e \u064a\u064f\u062e\u064e\u0641\u0651\u0650\u0641\u0650 \u0627\u0644\u0644\u0651\u064e\u0647\u064f \u062d\u0650\u0633\u0627\u0628\u064e\u0643\u064e",
                "englishOriginal": "The Prophet (SAWA) said, 'Improve your temperament, and Allah will lighten your account.'"
            },
            {
                "text": "Jealousy burns up faith just like fire burns up dry wood.",
                "speaker": "Imam al-Baqir (AS)",
                "blankWord": "Jealousy",
                "options": [
                    "asked",
                    "Jealousy",
                    "with",
                    "those"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0627\u0644\u0628\u0627\u0642\u0631\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0625\u0646\u0651\u064e \u0627\u0644\u062d\u064e\u0633\u064e\u062f \u0644\u064e\u064a\u064e\u0623\u0643\u064f\u0644\u064f \u0627\u0644\u0625\u064a\u0645\u0627\u0646\u064e \u0643\u0645\u0627 \u062a\u064e\u0623\u0643\u064f\u0644\u064f \u0627\u0644\u0646\u0651\u0627\u0631\u064f \u0627\u0644\u062d\u064e\u0637\u064e\u0628\u064e",
                "englishOriginal": "Imam al-Baqir (AS) said, 'Jealousy consumes faith like fire consumes dry wood.'"
            },
            {
                "text": "The jealous person thinks that if someone else loses something, he gains something.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "something",
                "options": [
                    "doesn",
                    "like",
                    "decoration",
                    "something"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u062d\u0627\u0633\u0650\u062f\u064f \u064a\u064e\u0631\u0649\u200f \u0623\u0646\u0651\u064e \u0632\u064e\u0648\u0627\u0644\u064e \u0627\u0644\u0646\u0651\u0650\u0639\u0645\u064e\u0629\u0650 \u0639\u064e\u0645\u0651\u064e\u0646 \u064a\u064e\u062d\u0633\u064f\u062f\u064f\u0647\u064f \u0646\u0650\u0639\u0652\u0645\u064e\u0629\u064c \u0639\u0644\u064e\u064a\u0647\u0650",
                "englishOriginal": "Imam Ali (AS) said, 'The jealous one sees a loss for the one he is jealous of as a gain for himself.'"
            },
            {
                "text": "There are three signs of a jealous person: he talks bad behind your back, is fake nice to your face, and is happy when you are sad.",
                "speaker": "Imam al-Sadiq (AS)",
                "blankWord": "jealous",
                "options": [
                    "garden",
                    "that",
                    "others",
                    "jealous"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0627\u0644\u0635\u0651\u0627\u062f\u0642\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0642\u0627\u0644\u064e \u0644\u064f\u0642\u0645\u0627\u0646\u064f \u0644\u0627\u0628\u0646\u0650\u0647\u0650 : \u0644\u0644\u062d\u0627\u0633\u0650\u062f\u0650 \u062b\u064e\u0644\u0627\u062b\u064f \u0639\u064e\u0644\u0627\u0645\u0627\u062a\u064d : \u064a\u064e\u063a\u0652\u062a\u0627\u0628\u064f \u0625\u0630\u0627 \u063a\u0627\u0628\u064e \u060c \u0648\u064a\u064e\u062a\u064e\u0645\u0644\u0651\u0642\u064f \u0625\u0630\u0627 \u0634\u064e\u0647\u0650\u062f\u064e \u060c \u0648\u064a\u064e\u0634\u0652\u0645\u064e\u062a\u064f \u0628\u0627\u0644\u0645\u064f\u0635\u064a\u0628\u064e\u0629\u0650",
                "englishOriginal": "Imam al-Sadiq (AS) said, 'Luqman told his son, 'There are three signs of the jealous person: he backbites someone in his absence, flatters him in his presence, and rejoices at the misery of others.'"
            },
            {
                "text": "The person with the most regret is the one who talks about being fair but acts unfairly.",
                "speaker": "Imam al-Sadiq (AS)",
                "blankWord": "unfairly",
                "options": [
                    "friend",
                    "plant",
                    "friends",
                    "unfairly"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0627\u0644\u0635\u0651\u0627\u062f\u0642\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0625\u0646\u0651 \u0623\u0639\u0638\u064e\u0645\u064e \u0627\u0644\u0646\u0651\u0627\u0633\u0650 \u064a\u064e\u0648\u0645\u064e \u0627\u0644\u0642\u0650\u064a\u0627\u0645\u064e\u0629\u0650 \u0648\u0645\u064e\u0634\u0650\u064a\u0651\u0627\u064b \u0639\u0644\u064a\u0647\u0650 \u0645\u064e\u0646 \u0648\u064e\u0635\u0641\u064e \u0639\u064e\u062f\u0652\u0644\u0627\u064b \u062b\u064f\u0645\u0651\u064e \u062e\u0627\u0644\u064e\u0641\u064e\u0647\u064f \u0625\u0644\u0649\u200f \u063a\u064e\u064a\u0631\u0650\u0647\u0650",
                "englishOriginal": "Imam al-Sadiq (AS) said, 'The most regretful person on the Day of Resurrection will be the man who speaks of justice yet acts in opposition to it with others.'"
            },
            {
                "text": "I have found that a good deed is a light in the heart, a decoration on the face, and strength in action.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "decoration",
                "options": [
                    "decoration",
                    "good",
                    "leader",
                    "lost"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0648\u064e\u062c\u064e\u062f\u0652\u062a\u064f \u0627\u0644\u062d\u064e\u0633\u064e\u0646\u0629\u064e \u0646\u064f\u0648\u0631\u0627\u064b \u0641\u064a \u0627\u0644\u0642\u064e\u0644\u0628\u0650 \u060c \u0648\u0632\u064e\u064a\u0652\u0646\u0627\u064b \u0641\u064a \u0627\u0644\u0648\u064e\u062c\u0652\u0647\u0650 \u060c \u0648\u0642\u064f\u0648\u0651\u0629\u064b \u0641\u064a \u0627\u0644\u0639\u064e\u0645\u0644\u0650",
                "englishOriginal": "The Prophet (SAWA) said, 'I have found the good deed to be a light in the heart, an adornment on the face, and strength in action.'"
            },
            {
                "text": "Learning when you are young is like carving into stone.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "Learning",
                "options": [
                    "nine",
                    "Putting",
                    "Learning",
                    "down"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0645\u064e\u062b\u064e\u0644\u064f \u0627\u0644\u0651\u0630\u064a \u064a\u064e\u062a\u064e\u0639\u0644\u0651\u0645\u064f \u0641\u064a \u0635\u0650\u063a\u064e\u0631\u0647\u0650 \u0643\u0627\u0644\u0646\u0651\u064e\u0642\u0652\u0634\u0650 \u0641\u064a \u0627\u0644\u062d\u064e\u062c\u064e\u0631\u0650",
                "englishOriginal": "The Prophet (SAWA) said, 'The similitude of one who learns in his childhood is like carving on stone.'"
            },
            {
                "text": "Three things stop forgetfulness: reading the Quran, brushing teeth, and fasting.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "forgetfulness",
                "options": [
                    "forgetfulness",
                    "away",
                    "their",
                    "good"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u062b\u0644\u0627\u062b\u0629\u064c \u064a\u064f\u0630\u0647\u0650\u0628\u0646\u064e \u0627\u0644\u0646\u0651\u0650\u0633\u064a\u0627\u0646\u064e \u0648\u064a\u064f\u062d\u0652\u062f\u0650\u062b\u0652\u0646\u064e \u0627\u0644\u0630\u0651\u0650\u0643\u0652\u0631\u064e : \u0642\u0650\u0631\u0627\u0621\u0629\u064f \u0627\u0644\u0642\u064f\u0631\u0622\u0646\u0650 \u060c \u0648\u0627\u0644\u0633\u0651\u0650\u0648\u0627\u0643\u064f \u060c \u0648\u0627\u0644\u0635\u0651\u0650\u064a\u0627\u0645\u064f",
                "englishOriginal": "The Prophet (SAWA) said, 'Three things eliminate forgetfulness and incite remembrance: recitation of the Qur'an, brushing the teeth, and fasting.'"
            },
            {
                "text": "Holding a grudge is the worst fault.",
                "speaker": "1630. Imam Ali (AS)",
                "blankWord": "Holding",
                "options": [
                    "Holding",
                    "mind",
                    "raises",
                    "brother"
                ],
                "arabic": "1630. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u062d\u0650\u0642\u0652\u062f\u064f \u0627\u064e\u0644\u0652\u0623\u0645\u064f \u0627\u0644\u0639\u064f\u064a\u0648\u0628\u0650.",
                "englishOriginal": "1630. Imam Ali (AS) said, 'Resentment is the basest of defects.'"
            },
            {
                "text": "The person who holds grudges hurts their own soul and has lots of worry.",
                "speaker": "1635. Imam Ali (AS)",
                "blankWord": "grudges",
                "options": [
                    "Being",
                    "grudges",
                    "Hoarding",
                    "SAWA"
                ],
                "arabic": "1635. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u062d\u064e\u0642\u0648\u062f\u064f \u0645\u064f\u0639\u0630\u0651\u064e\u0628\u064f \u0627\u0644\u0646\u0651\u0641\u0633\u0650 \u060c \u0645\u064f\u062a\u064e\u0636\u0627\u0639\u064e\u0641\u064f \u0627\u0644\u0647\u064e\u0645\u0651\u0650",
                "englishOriginal": "1635. Imam Ali (AS) said, 'The resentful person has a tormented soul and his anxiety is manifold.'"
            },
            {
                "text": "Talking about a problem is better than keeping anger inside.",
                "speaker": "1637. Imam al-Hadi (AS)",
                "blankWord": "Talking",
                "options": [
                    "smallest",
                    "only",
                    "Talking",
                    "truth"
                ],
                "arabic": "1637. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0627\u0644\u0647\u0627\u062f\u064a\u0651\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u0639\u0650\u062a\u0627\u0628\u064f \u062e\u064e\u064a\u0631\u064c \u0645\u0650\u0646 \u0627\u0644\u062d\u0650\u0642\u0652\u062f\u0650",
                "englishOriginal": "1637. Imam al-Hadi (AS) said, 'Reproof [expressed] is better than resentment [harboured within].'"
            },
            {
                "text": "My son! Do not ever make fun of anyone because of their old clothes, for verily your Lord and his Lord is the same One.",
                "speaker": "1640. Luqman (AS),",
                "blankWord": "because",
                "options": [
                    "fill",
                    "love",
                    "because",
                    "into"
                ],
                "arabic": "1640. \u0644\u0642\u0645\u0627\u0646\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 - \u0644\u0627\u0628\u0646\u0650\u0647\u0650 - : \u064a\u0627 \u0628\u064f\u0646\u064a\u0651\u064e \u0644\u0627 \u062a\u064f\u062d\u064e\u0642\u0651\u0650\u0631\u0646\u0651\u064e \u0623\u062d\u064e\u062f\u0627\u064b \u0628\u062e\u064f\u0644\u0652\u0642\u0627\u0646\u0650 \u062b\u0650\u064a\u0627\u0628\u0650\u0647\u0650 \u061b \u0641\u0625\u0646\u0651\u064e \u0631\u0628\u0651\u064e\u0643\u064e \u0648\u0631\u0628\u0651\u064e\u0647\u064f \u0648\u0627\u062d\u062f\u064c",
                "englishOriginal": "1640. Luqman (AS), said to his son, 'My son! Do not ever scorn anybody because of his ragged clothes, for verily your Lord and his Lord is the same One.'"
            },
            {
                "text": "Do not look down on any of Allah's creatures, for you do not know which of them is the friend of Allah.",
                "speaker": "1641. The Prophet (SAWA)",
                "blankWord": "creatures",
                "options": [
                    "name",
                    "creatures",
                    "anyone",
                    "Clemency"
                ],
                "arabic": "1641. \u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0644\u0627 \u064a\u064e\u0632\u0652\u0631\u064e\u0623\u0646\u0651\u064e \u0623\u062d\u062f\u064f\u0643\u064f\u0645 \u0628\u0623\u062d\u062f\u064d \u0645\u0646 \u062e\u064e\u0644\u0642\u0650 \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0641\u0625\u0646\u0651\u064e\u0647\u064f \u0644\u0627 \u064a\u064e\u062f\u0631\u064a \u0623\u064a\u0651\u064f\u0647\u064f\u0645 \u0648\u0644\u064a\u0651\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650",
                "englishOriginal": "1641. The Prophet (SAWA) said, 'Do not hold any of Allah's creatures in disdain, for you do not know which of them is the friend of Allah.'"
            },
            {
                "text": "Do not ever look down on any Muslim, for verily the lowest of them is great in the sight of Allah.",
                "speaker": "1644. The Prophet (SAWA)",
                "blankWord": "Muslim",
                "options": [
                    "yourself",
                    "Muslim",
                    "upon",
                    "burns"
                ],
                "arabic": "1644. \u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0644\u0627 \u062a\u064f\u062d\u064e\u0642\u0651\u0650\u0631\u0646\u0651\u064e \u0623\u062d\u064e\u062f\u0627\u064b \u0645\u0650\u0646 \u0627\u0644\u0645\u0633\u0644\u0645\u064a\u0646\u064e \u060c \u0641\u0625\u0646\u0651\u064e \u0635\u064e\u063a\u064a\u0631\u064e\u0647\u064f\u0645 \u0639\u0650\u0646\u062f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0643\u064e\u0628\u064a\u0631\u064c",
                "englishOriginal": "1644. The Prophet (SAWA) said, 'Do not ever scorn any of the Muslims, for verily the lowest of them is great in the sight of Allah.'"
            },
            {
                "text": "The truth is the strongest helper.",
                "speaker": "1647. Imam Ali (AS)",
                "blankWord": "strongest",
                "options": [
                    "what",
                    "worker",
                    "worry",
                    "strongest"
                ],
                "arabic": "1647. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u062d\u0642\u0651\u064f \u0623\u0642\u0648\u0649\u200f \u0638\u064e\u0647\u064a\u0631\u064d",
                "englishOriginal": "1647. Imam Ali (AS) said, 'The truth is the strongest support.'"
            },
            {
                "text": "O my son! Be patient with the truth even if it is hard.",
                "speaker": "1652. Imam al-Baqir (AS)",
                "blankWord": "patient",
                "options": [
                    "patient",
                    "raises",
                    "Muslim",
                    "worst"
                ],
                "arabic": "1652. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0627\u0644\u0628\u0627\u0642\u0631\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : ... \u0623\u064a\u0652 \u0628\u064f\u0646\u064e\u064a\u0651\u064e \u060c \u0627\u0635\u0628\u0650\u0631\u0652 \u0639\u0644\u0649\u200f \u0627\u0644\u062d\u0642\u0651\u0650 \u0648\u0625\u0646\u0652 \u0643\u0627\u0646\u064e \u0645\u064f\u0631\u0651\u0627\u064b",
                "englishOriginal": "1652. Imam al-Baqir (AS) said... 'O my son! Endure the truth even if it be bitter.'"
            },
            {
                "text": "The most pious person is the one who tells the truth, whether it is for him or against him.",
                "speaker": "1653. The Prophet (SAWA)",
                "blankWord": "whether",
                "options": [
                    "decoration",
                    "lots",
                    "whether",
                    "make"
                ],
                "arabic": "1653. \u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0623\u062a\u0652\u0642\u0649\u200f \u0627\u0644\u0646\u0651\u0627\u0633\u0650 \u0645\u064e\u0646 \u0642\u0627\u0644\u064e \u0627\u0644\u062d\u0642\u0651\u064e \u0641\u064a\u0645\u0627 \u0644\u064e\u0647\u064f \u0648\u0639\u064e\u0644\u064e\u064a\u0647\u0650",
                "englishOriginal": "1653. The Prophet (SAWA) said, 'The most Godwary of people is he who speaks the truth, be it for or against him.'"
            },
            {
                "text": "True honor is being humble to the truth.",
                "speaker": "1660. Imam al-Sadiq (AS)",
                "blankWord": "humble",
                "options": [
                    "humble",
                    "truth",
                    "long",
                    "Halal"
                ],
                "arabic": "1660. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0627\u0644\u0635\u0651\u0627\u062f\u0642\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u0639\u0650\u0632\u0651\u064f \u0623\u0646\u0652 \u062a\u064e\u0630\u0650\u0644\u0651\u064e \u0644\u0644\u062d\u0642\u0651\u0650 \u0625\u0630\u0627 \u0644\u064e\u0632\u0650\u0645\u064e\u0643\u064e",
                "englishOriginal": "1660. Imam al-Sadiq (AS) said, 'Honour is that you humble yourself to the truth when you face it.'"
            },
            {
                "text": "Wisdom is the light of every heart.",
                "speaker": "1693. Prophet Jesus (AS)",
                "blankWord": "Wisdom",
                "options": [
                    "make",
                    "Wisdom",
                    "others",
                    "they"
                ],
                "arabic": "1693. \u0639\u064a\u0633\u0649 \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0625\u0646\u0651 \u0627\u0644\u062d\u0650\u0643\u0645\u064e\u0629\u064e \u0646\u064f\u0648\u0631\u064f \u0643\u064f\u0644\u0651\u0650 \u0642\u064e\u0644\u0628\u064d",
                "englishOriginal": "1693. Prophet Jesus (AS) said, 'Verily wisdom is the light of every heart.'"
            },
            {
                "text": "My son, learn wisdom and you will become noble...",
                "speaker": "1694. Luqman (AS)",
                "blankWord": "wisdom",
                "options": [
                    "brother",
                    "completes",
                    "debt",
                    "wisdom"
                ],
                "arabic": "1694. \u0644\u064f\u0642\u0645\u0627\u0646\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645... : \u064a\u0627 \u0628\u064f\u0646\u064e\u064a\u0651 \u060c \u062a\u064e\u0639\u0644\u0651\u064e\u0645\u0650 \u0627\u0644\u062d\u0650\u0643\u0645\u064e\u0629\u064e \u062a\u064e\u0634\u0652\u0631\u064f\u0641\u0652 \u061b \u0641\u0625\u0646\u0651\u064e \u0627\u0644\u062d\u0650\u0643\u0645\u064e\u0629\u064e \u062a\u064e\u062f\u064f\u0644\u0651\u064f \u0639\u0644\u0649\u200f \u0627\u0644\u062f\u0651\u0650\u064a\u0646\u0650 \u060c \u0648\u062a\u064f\u0634\u064e\u0631\u0651\u0650\u0641\u064f \u0627\u0644\u0639\u064e\u0628\u0652\u062f\u064e \u0639\u0644\u0649\u200f \u0627\u0644\u062d\u064f\u0631\u0651\u0650 \u060c \u0648\u062a\u064e\u0631\u0641\u064e\u0639\u064f \u0627\u0644\u0645\u0650\u0633\u0643\u064a\u0646\u064e \u0639\u0644\u0649\u200f \u0627\u0644\u063a\u064e\u0646\u064a\u0651\u0650 \u060c \u0648\u062a\u064f\u0642\u064e\u062f\u0651\u0650\u0645\u064f \u0627\u0644\u0635\u0651\u064e\u063a\u064a\u0631\u064e \u0639\u0644\u0649\u200f \u0627\u0644\u0643\u064e\u0628\u064a\u0631\u0650",
                "englishOriginal": "1694. Luqman (AS) said... 'My son, learn wisdom and you will become noble, for verily wisdom... raises the poor above the rich and it precedes the young over the old.'"
            },
            {
                "text": "Wisdom is the garden of smart people and the fun of the noble.",
                "speaker": "1697. Imam Ali (AS)",
                "blankWord": "Wisdom",
                "options": [
                    "worship",
                    "your",
                    "manners",
                    "Wisdom"
                ],
                "arabic": "1697. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u062d\u0650\u0643\u0645\u064e\u0629\u064f \u0631\u064e\u0648\u0636\u064e\u0629\u064f \u0627\u0644\u0639\u064f\u0642\u064e\u0644\u0627\u0621\u0650 \u060c \u0648\u0646\u064f\u0632\u0652\u0647\u064e\u0629\u064f \u0627\u0644\u0646\u0651\u064f\u0628\u064e\u0644\u0627\u0621\u0650",
                "englishOriginal": "1697. Imam Ali (AS) said, 'Wisdom is the garden of the intelligent ones and the amusement of the noble.'"
            },
            {
                "text": "Wisdom is a tree that grows in the heart and produces fruit on the tongue.",
                "speaker": "1698. Imam Ali (AS)",
                "blankWord": "produces",
                "options": [
                    "leader",
                    "keeping",
                    "produces",
                    "whether"
                ],
                "arabic": "1698. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u062d\u0650\u0643\u0645\u064e\u0629\u064f \u0634\u064e\u062c\u064e\u0631\u0629\u064c \u062a\u064e\u0646\u0652\u0628\u064f\u062a\u064f \u0641\u064a \u0627\u0644\u0642\u064e\u0644\u0628\u0650 \u060c \u0648\u062a\u064f\u062b\u0652\u0645\u0650\u0631\u064f \u0639\u0644\u0649\u200f \u0627\u0644\u0644\u0651\u0650\u0633\u0627\u0646\u0650",
                "englishOriginal": "1698. Imam Ali (AS) said, 'Wisdom is a tree that grows in the heart and produces fruit on the tongue.'"
            },
            {
                "text": "Wisdom is like a lost treasure for a believer, so seek it even from someone who doesn't believe.",
                "speaker": "1700. Imam Ali (AS)",
                "blankWord": "treasure",
                "options": [
                    "back",
                    "down",
                    "does",
                    "treasure"
                ],
                "arabic": "1700. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u062d\u0650\u0643\u0645\u064e\u0629\u064f \u0636\u064e\u0627\u0644\u0651\u0629\u064f \u0627\u0644\u0645\u0624\u0645\u0646\u0650 \u060c \u0641\u0627\u0637\u0652\u0644\u064f\u0628\u0648\u0647\u0627 \u0648\u0644\u064e\u0648 \u0639\u0646\u062f\u064e \u0627\u0644\u0645\u064f\u0634\u0631\u0650\u0643\u0650 \u062a\u0643\u0648\u0646\u0648\u0627 \u0623\u062d\u064e\u0642\u0651\u064e \u0628\u0647\u0627 \u0648\u0623\u0647\u0644\u064e\u0647\u0627",
                "englishOriginal": "1700. Imam Ali (AS) said, 'Wisdom is the lost property of the believer, so seek it even from the polytheist for you will be more deserving and worthier of it [than him].'"
            },
            {
                "text": "Being gentle is the start of wisdom.",
                "speaker": "1711. The Prophet (SAWA)",
                "blankWord": "gentle",
                "options": [
                    "bought",
                    "decoration",
                    "being",
                    "gentle"
                ],
                "arabic": "1711. \u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0625\u0646\u0651 \u0627\u0644\u0631\u0651\u0650\u0641\u0652\u0642\u064e \u0631\u0623\u0633\u064f \u0627\u0644\u062d\u0650\u0643\u0645\u064e\u0629\u0650",
                "englishOriginal": "1711. The Prophet (SAWA) said, 'Verily leniency is the fountainhead of wisdom.'"
            },
            {
                "text": "Wisdom grows in the heart of the humble person and does not grow in the heart of the proud person.",
                "speaker": "1719. Imam al-Kazim (AS)",
                "blankWord": "Wisdom",
                "options": [
                    "want",
                    "Saying",
                    "first",
                    "Wisdom"
                ],
                "arabic": "1719. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0627\u0644\u0643\u0627\u0638\u0645\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : ... \u0627\u0644\u062d\u0650\u0643\u0645\u064e\u0629\u064f \u062a\u064e\u0639\u0652\u0645\u064f\u0631\u064f \u0641\u064a \u0642\u064e\u0644\u0628\u0650 \u0627\u0644\u0645\u064f\u062a\u0648\u0627\u0636\u0650\u0639\u0650\u060c \u0648\u0644\u0627 \u062a\u064e\u0639\u0652\u0645\u064f\u0631\u064f \u0641\u064a \u0642\u064e\u0644\u0628\u0650 \u0627\u0644\u0645\u064f\u062a\u064e\u0643\u0628\u0651\u0650\u0631\u0650 \u0627\u0644\u062c\u0628\u0651\u0627\u0631\u0650... ",
                "englishOriginal": "1719. Imam al-Kazim (AS) said, '...wisdom thrives in the heart of the humble and does not thrive in the heart of the proud and haughty...'"
            },
            {
                "text": "Do not swear by Allah whether you are telling the truth or lying.",
                "speaker": "1725. Imam al-Sadiq (AS)",
                "blankWord": "whether",
                "options": [
                    "whether",
                    "want",
                    "patient",
                    "when"
                ],
                "arabic": "1725. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0627\u0644\u0635\u0651\u0627\u062f\u0642\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0644\u0627 \u062a\u064e\u062d\u0652\u0644\u0650\u0641\u0648\u0627 \u0628\u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0627\u062f\u0650\u0642\u064a\u0646\u064e \u0648\u0644\u0627 \u0643\u0627\u0630\u0650\u0628\u064a\u0646\u064e...",
                "englishOriginal": "1725. Imam al-Sadiq (AS) said, 'Do not take oath by Allah whether you are truthful or lying...'"
            },
            {
                "text": "You must stick to what is Halal, be good to your family, and remember Allah at all times.",
                "speaker": "1731. Imam Ali (AS)",
                "blankWord": "remember",
                "options": [
                    "remember",
                    "look",
                    "patient",
                    "brothers"
                ],
                "arabic": "1731. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0639\u0644\u064e\u064a\u0643\u064e \u0628\u0644\u064f\u0632\u0648\u0645\u0650 \u0627\u0644\u062d\u064e\u0644\u0627\u0644\u0650 \u060c \u0648\u062d\u064f\u0633\u0646\u0650 \u0627\u0644\u0628\u0650\u0631\u0651\u0650 \u0628\u0627\u0644\u0639\u0650\u064a\u0627\u0644\u0650 \u060c \u0648\u0630\u0650\u0643\u0631\u0650 \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0641\u064a \u0643\u064f\u0644\u0651\u0650 \u062d\u0627\u0644\u064d",
                "englishOriginal": "1731. Imam Ali (AS) said, 'It is incumbent upon you to be bound to the lawful, and excel in goodness to your family, and be in remembrance of Allah at all times.'"
            },
            {
                "text": "It is not allowed to use your brother's things without asking.",
                "speaker": "1733. The Prophet (SAWA)",
                "blankWord": "allowed",
                "options": [
                    "allowed",
                    "start",
                    "hurting",
                    "birth"
                ],
                "arabic": "1733. \u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u0651\u064e\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0644\u0627 \u064a\u064e\u062d\u0650\u0644\u0651\u064f \u0644\u0627\u0645\u0631\u0626\u064d \u0645\u0650\u0646 \u0645\u0627\u0644\u0650 \u0623\u062e\u064a\u0647\u0650 \u0634\u064a\u200f\u0621\u064c \u0625\u0644\u0651\u0627 \u0628\u0637\u0650\u064a\u0628\u0650 \u0646\u064e\u0641\u0652\u0633\u064d \u0645\u0650\u0646\u0647\u064f\u200f",
                "englishOriginal": "1733. The Prophet (SAWA) said, 'It is unlawful for anyone to use the property of his brother except by his consent.'"
            },
            {
                "text": "Being patient and kind completes your mind.",
                "speaker": "1735. Imam Ali (AS)",
                "blankWord": "completes",
                "options": [
                    "person",
                    "whole",
                    "completes",
                    "habit"
                ],
                "arabic": "1735. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u062d\u0650\u0644\u0645\u064f \u062a\u064e\u0645\u0627\u0645\u064f \u0627\u0644\u0639\u064e\u0642\u0644\u0650",
                "englishOriginal": "1735. Imam Ali (AS) said, 'Clemency is the completion of the intellect.'"
            },
            {
                "text": "You should be patient, for it is the fruit of knowledge.",
                "speaker": "1740. Imam Ali (AS)",
                "blankWord": "knowledge",
                "options": [
                    "anger",
                    "best",
                    "first",
                    "knowledge"
                ],
                "arabic": "1740. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0639\u0644\u064e\u064a\u0643\u064e \u0628\u0627\u0644\u062d\u0650\u0644\u0645\u0650 \u061b \u0641\u0625\u0646\u0651\u0647\u064f \u062b\u0645\u064e\u0631\u064e\u0629\u064f \u0627\u0644\u0639\u0650\u0644\u0645\u0650",
                "englishOriginal": "1740. Imam Ali (AS) said, 'Incumbent upon you is clemency for verily it is the fruit of knowledge.'"
            },
            {
                "text": "The one who is patient becomes a leader.",
                "speaker": "1743. Imam Ali (AS)",
                "blankWord": "patient",
                "options": [
                    "patient",
                    "sweat",
                    "with",
                    "first"
                ],
                "arabic": "1743. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0645\u064e\u0646 \u062d\u064e\u0644\u064f\u0645\u064e \u0633\u0627\u062f\u064e",
                "englishOriginal": "1743. Imam Ali (AS) said, 'One who is clement has the upper hand.'"
            },
            {
                "text": "Clemency is holding back anger and controlling yourself.",
                "speaker": "1749. Imam al-Hasan (AS), when asked about clemency,",
                "blankWord": "controlling",
                "options": [
                    "decoration",
                    "controlling",
                    "raises",
                    "advice"
                ],
                "arabic": "1749. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0627\u0644\u062d\u0633\u0646\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 - \u0648\u0642\u062f \u0633\u064f\u0626\u0644\u064e \u0639\u0646\u0650 \u0627\u0644\u062d\u0650\u0644\u0652\u0645\u0650 - : \u0643\u064e\u0638\u0652\u0645\u064f \u0627\u0644\u063a\u064e\u064a\u0638\u0650 \u0648\u0645\u0650\u0644\u0652\u0643\u064f \u0627\u0644\u0646\u0651\u064e\u0641\u0652\u0633\u0650",
                "englishOriginal": "1749. Imam al-Hasan (AS), when asked about clemency, said, '[It is] suppressing one's anger and controlling oneself.'"
            },
            {
                "text": "You only know who is patient when they get angry.",
                "speaker": "1750. Luqman (AS)",
                "blankWord": "patient",
                "options": [
                    "treated",
                    "patient",
                    "best",
                    "person"
                ],
                "arabic": "1750. \u0644\u0642\u0645\u0627\u0646\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0644\u0627 \u064a\u064f\u0639\u0652\u0631\u064e\u0641\u064f \u0627\u0644\u062d\u064e\u0644\u064a\u0645\u064f \u0625\u0644\u0651\u0627 \u0639\u0650\u0646\u062f\u064e \u0627\u0644\u063a\u064e\u0636\u064e\u0628\u0650",
                "englishOriginal": "1750. Luqman (AS) said, 'The clement person is not known until he is angered.'"
            },
            {
                "text": "Being foolish is the worst sickness.",
                "speaker": "1753. Imam Ali (AS)",
                "blankWord": "sickness",
                "options": [
                    "sickness",
                    "putting",
                    "another",
                    "goodness"
                ],
                "arabic": "1753. \u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0639\u0644\u064a\u0651\u064c \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0627\u0644\u062d\u064f\u0645\u0652\u0642\u064f \u0623\u062f\u0652\u0648\u064e\u0623\u064f \u0627\u0644\u062f\u0651\u0627\u0621\u0650",
                "englishOriginal": "1753. Imam Ali (AS) said, 'Foolishness is the worst disease.'"
            }
        ]
    },
    "trueFriendship": {
        "name": "True Friendship",
        "emoji": "\ud83d\udcab",
        "color": "#FFB347",
        "hadiths": [
            {
                "text": "A believer is the brother of another believer, like one body. If any part of him hurts, he feels its pain in his whole body.",
                "speaker": "Imam al-Sadiq (AS)",
                "blankWord": "believer",
                "options": [
                    "believer",
                    "from",
                    "things",
                    "ones"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645\u064f \u0627\u0644\u0635\u0651\u0627\u062f\u0642\u064f \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645: \u0627\u0644\u0645\u0624\u0645\u0646\u064f \u0623\u062e\u0648 \u0627\u0644\u0645\u0624\u0645\u0646\u0650 \u0643\u0627\u0644\u062c\u064e\u0633\u064e\u062f\u0650 \u0627\u0644\u0648\u0627\u062d\u062f\u0650\u060c \u0625\u0646\u0650 \u0627\u0634\u062a\u0643\u064e\u0649\u200f \u0634\u064a\u0626\u0627\u064b \u0645\u0650\u0646\u0647\u064f \u0648\u064e\u062c\u064e\u062f\u064e \u0623\u0644\u0645\u064e \u0630\u0644\u0643\u064e \u0641\u064a \u0633\u0627\u0626\u0631\u0650 \u062c\u0633\u062f\u0650\u0647\u0650",
                "englishOriginal": "Imam al-Sadiq (AS) said, 'A believer is the brother of another believer, like a single body. If any part of him suffers, he will feel its pain in his entire body.'"
            },
            {
                "text": "Make true friends and get more of them, for they are a help in good times and a shield in hard times.",
                "speaker": "Imam Ali (AS)",
                "blankWord": "friends",
                "options": [
                    "every",
                    "friends",
                    "days",
                    "make"
                ],
                "arabic": "\u0627\u0644\u0625\u0645\u0627\u0645 \u0639\u0644\u064a\u064c\u0651 \u0639\u0644\u064a\u0647 \u0627\u0644\u0633\u0644\u0627\u0645 : \u0639\u064e\u0644\u064e\u064a\u0643\u064e \u0628\u0625\u062e\u0648\u0627\u0646\u0650 \u0627\u0644\u0635\u0650\u0651\u062f\u0652\u0642\u0650 \u0641\u0623\u0643\u0652\u062b\u0650\u0631\u0652 \u0645\u0650\u0646\u0650 \u0627\u0643\u062a\u0650\u0633\u0627\u0628\u0650\u0647\u0650\u0645\u061b \u0641\u0625\u0646\u064e\u0651\u0647\u064f\u0645 \u0639\u064f\u062f\u0651\u0629\u064c \u0639\u0650\u0646\u062f\u064e \u0627\u0644\u0631\u064e\u0651\u062e\u0627\u0621\u0650 \u060c \u0648\u062c\u064f\u0646\u0651\u0629\u064c \u0639\u0650\u0646\u062f\u064e \u0627\u0644\u0628\u064e\u0644\u0627\u0621\u0650",
                "englishOriginal": "Imam Ali (AS) said, 'Adopt [the friendship of] true brothers and increase in your acquisition of them, for they are an asset in times of prosperity, and a shield during afflictions.'"
            },
            {
                "text": "When one of you likes his friend or brother, he should tell him.",
                "speaker": "The Prophet (SAWA)",
                "blankWord": "brother",
                "options": [
                    "know",
                    "brother",
                    "into",
                    "their"
                ],
                "arabic": "\u0631\u0633\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0635\u0644\u0649 \u0627\u0644\u0644\u064e\u0651\u0647 \u0639\u0644\u064a\u0647 \u0648\u0622\u0644\u0647 : \u0625\u0630\u0627 \u0623\u062d\u0628\u064e\u0651 \u0623\u062d\u062f\u064f\u0643\u064f\u0645 \u0635\u0627\u062d\u0650\u0628\u064e\u0647\u064f \u0623\u0648 \u0623\u062e\u0627\u0647\u064f \u0641\u0644\u064a\u064f\u0639\u0652\u0644\u0650\u0645\u0652\u0647\u064f",
                "englishOriginal": "The Prophet (SAWA) said, 'When one of you likes his companion or brother, he should let him know.'"
            }
        ]
    }
};

// Teen Hadiths (Original - without arabic/englishOriginal for now)
const TEEN_HADITHS = {
    kindness: {
        name: "Kindness & Sharing",
        emoji: "",
        color: "#FF6B9D",
        hadiths: [
            {
                text: "Imam Ali (AS) said, 'Self-sacrifice is the highest of virtues.'",
                speaker: "Imam Ali (AS)",
                blankWord: "virtues",
                options: ["virtues", "buildings", "games", "mountains"],
                arabic: "",
                englishOriginal: "Imam Ali (AS) said, 'Self-sacrifice is the highest of virtues.'"
            },
            {
                text: "Imam Ali (AS) said, 'Self-sacrifice is a characteristic of the righteous.'",
                speaker: "Imam Ali (AS)",
                blankWord: "righteous",
                options: ["righteous", "lazy", "sleepy", "hungry"],
                arabic: "",
                englishOriginal: "Imam Ali (AS) said, 'Self-sacrifice is a characteristic of the righteous.'"
            }
        ]
    },
    brotherhood: {
        name: "Brotherhood & Friends",
        emoji: "",
        color: "#6B5BFF",
        hadiths: []
    },
    goodManners: {
        name: "Good Manners",
        emoji: "",
        color: "#00C9A7",
        hadiths: []
    },
    trueFriendship: {
        name: "True Friendship",
        emoji: "",
        color: "#FFB347",
        hadiths: []
    }
};

// Get all hadiths as a flat array based on mode
function getAllHadiths(mode) {
    const dataset = mode === 'teen' ? TEEN_HADITHS : KIDS_HADITHS;
    const all = [];
    for (const category of Object.values(dataset)) {
        for (const hadith of category.hadiths) {
            all.push({
                ...hadith,
                category: category.name,
                emoji: category.emoji,
                color: category.color
            });
        }
    }
    return all;
}

// Shuffle array helper
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}
