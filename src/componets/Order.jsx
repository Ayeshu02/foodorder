import { Box, Chip, Grid, Slider, Stack, Typography, Pagination } from '@mui/material';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Mycards from '../controls/Mycards';

const Order = () => {
    const [selectedcategory, setselectedcategory] = useState("All");
    const [filterdata, setfilterdata] = useState([]);
    const [value, setvalue] = useState([5]);
    const [allproducts, setallproduct] = useState([]);
    const [page, setPage] = useState(1);
    const itemsPerPage = 5;

    useEffect(() => {
        const fetchProduct = async () => {
            let result = await axios.get("https://dummyjson.com/products");
            setallproduct(result.data.products);
        };
        fetchProduct();
    }, []);

    useEffect(() => {
        let filteredProducts = allproducts.filter(prd =>
            selectedcategory === "All" || prd.category === selectedcategory
        );
        setfilterdata(filteredProducts);
    }, [selectedcategory, allproducts]);

    useEffect(() => {
        let filterprice = allproducts.filter(prd => prd.price <= value);
        setfilterdata(filterprice);
    }, [value]);

    const handleChange = (event, newvalue) => {
        setvalue(newvalue);
    };
    //handlepagechange event called
    const handlePageChange = (event, value) => {
        setPage(value);
    };

    const displayedData = filterdata.slice((page - 1) * itemsPerPage, page * itemsPerPage);

    return (
        <>
            <Stack direction='row' spacing={2} margin={1}>
                <Chip label='All' onClick={() => setselectedcategory("All")} color='primary' variant='filled' />
                <Chip label='furniture' onClick={() => setselectedcategory("furniture")} color='primary' variant='filled' />
                <Chip label='beauty' onClick={() => setselectedcategory("beauty")} color='primary' variant='filled' />
                <Chip label='fragrances' onClick={() => setselectedcategory("fragrances")} color='primary' variant='filled' />
                <Chip label='groceries' onClick={() => setselectedcategory("groceries")} color='primary' />
            </Stack>

            <Box sx={{ width: 300, m: 2 }}>
                <Slider
                    aria-label="Price Range"
                    value={value}
                    onChange={handleChange}
                    valueLabelDisplay="auto"
                    step={5}
                    marks
                    min={10}
                    max={3000}
                />
            </Box>

            <Grid
                size={{
                    sm: 12,
                    md: 6,
                    lg: 3

                }}
                container
                spacing={3}
                padding={4}
                gap={2}
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                }}
            >
                {displayedData.map(prod => (
                    <Box
                        key={prod.id}
                        sx={{
                            boxShadow: 3, // Adds a subtle shadow
                            borderRadius: 2, // Rounded corners
                            overflow: 'hidden', // Ensures no content overflows
                            transition: '0.3s', // Smooth hover effect
                            '&:hover': {
                                boxShadow: 6, // Increases shadow on hover
                                transform: 'scale(1.03)', // Slight zoom effect
                            }
                        }}
                    >
                        <Mycards data={prod} />
                    </Box>
                ))}
            </Grid>

                {/* paganation */}
            <Box display="flex" justifyContent="center" mt={2}>
                <Pagination
                    count={6}
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                />
            </Box>
        </>
    );
}

export default Order;
