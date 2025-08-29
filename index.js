const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());


app.post('/bfhl', (req, res) => {
    try {

        const { data } = req.body;


        if (!data || !Array.isArray(data)) {
            return res.status(400).json({ is_success: false, error: "Invalid input: 'data' must be an array." });
        }


        const user_id = "Abhiraj_Das"; 
        const email = "inbox4abhiraj@gmail.com";
        const roll_number = "22BDS0008";
        // ---------------------------------------------

        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];
        const special_characters = [];
        let sum = 0;
        let all_alphabets_string = "";


        data.forEach(item => {
            if (!isNaN(item)) { 
                const num = parseInt(item, 10);
                sum += num;
                if (num % 2 === 0) {
                    even_numbers.push(item); 
                } else {
                    odd_numbers.push(item);
                }
            } else if (typeof item === 'string' && /^[a-zA-Z]+$/.test(item)) { 
                alphabets.push(item.toUpperCase()); 
                all_alphabets_string += item;
            } else { 
                special_characters.push(item);
            }
        });

        const reversed_alphabets = all_alphabets_string.split('').reverse().join('');
        let concat_string = '';
        for (let i = 0; i < reversed_alphabets.length; i++) {
            concat_string += (i % 2 === 0) ? reversed_alphabets[i].toUpperCase() : reversed_alphabets[i].toLowerCase();
        }


        const response = {
            is_success: true, 
            user_id: user_id,
            email: email,
            roll_number: roll_number,
            odd_numbers: odd_numbers,
            even_numbers: even_numbers,
            alphabets: alphabets,
            special_characters: special_characters,
            sum: sum.toString(), 
            concat_string: concat_string
        };


        res.status(200).json(response);

    } catch (error) {

        res.status(500).json({ is_success: false, error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});