import React from 'react'
import { useState } from 'react';
import Header from '../Header';
import NavBar from '../NavBar';
import Footer from '../Footer'
import '../styles/variables.css';
import './Home.css';
import businessSuit from '../../utils/images/business-suit.svg'
import whiteDressShirt from '../../utils/images/white-dress-shirt.svg'
import charcoalBlazer from '../../utils/images/charcoal-blazer.svg'
import formalShoes from '../../utils/images/formal-shoes.svg'
import womensFormal from '../../utils/images/womens-formal.svg'
import dressPants from '../../utils/images/dress-pants.svg'
import productImage1 from '../../utils/images/0130_boys_american_in_paris_plp_c01_img.jpg'
import productImage2 from '../../utils/images/0206_w_polo_plp_c01_img.webp'
import productImage3 from '../../utils/images/1228_w_polo_plp_c01_img.jpg'
import productImage4 from '../../utils/images/s7-1474895_lifestyle.jpg'
import productImage5 from '../../utils/images/s7-1485221_lifestyle.webp'
import productImage6 from '../../utils/images/s7-1501060_lifestyle.webp'

const Home = ({ user }) => {
    return (
        <div>
            <Header user={user} />
            <NavBar user={user} />
            <div className='Body'>
                <Card maxW='sm' className='card1'>
                    <CardBody>
                        <Image className='image1'
                            alt='Professional business suit'
                            borderRadius='lg'
                            src={productImage1}
                        />
                        <Stack mt='6' spacing='3'>
                            <Heading size='md'>Executive Business Suit</Heading>
                            <Text>
                                A sophisticated navy blue business suit crafted from premium wool fabric, perfect for boardroom meetings and professional engagements. 
                                Features tailored fit, notch lapels, and subtle pinstripe pattern for timeless elegance.
                            </Text>
                            <Button colorScheme='blue' size='sm' mt={4}>
                                View Details
                            </Button>
                        </Stack>
                    </CardBody>
                </Card>
                <Card maxW='sm' className='card1'>
                    <CardBody>
                        <Image className='image1'
                            alt='Formal dress shirt'
                            borderRadius='lg'
                            src={productImage2}
                        />
                        <Stack mt='6' spacing='3'>
                            <Heading size='md'>Classic White Dress Shirt</Heading>
                            <Text>
                                Premium cotton dress shirt with spread collar and French cuffs. Features wrinkle-resistant fabric and perfect tailoring 
                                for a polished professional appearance. Essential for every formal wardrobe.
                            </Text>
                            <Button colorScheme='blue' size='sm' mt={4}>
                                View Details
                            </Button>
                        </Stack>
                    </CardBody>
                </Card>
                <Card maxW='sm' className='card1'>
                    <CardBody>
                        <Image className='image1'
                            alt='Formal blazer'
                            borderRadius='lg'
                            src={productImage3}
                        />
                        <Stack mt='6' spacing='3'>
                            <Heading size='md'>Charcoal Gray Blazer</Heading>
                            <Text>
                                Versatile charcoal blazer that transitions seamlessly from office to evening events. Made from fine wool blend 
                                with modern slim fit, perfect for business casual and formal occasions.
                            </Text>
                            <Button colorScheme='blue' size='sm' mt={4}>
                                View Details
                            </Button>
                        </Stack>
                    </CardBody>
                </Card>
                <Card maxW='sm' className='card1'>
                    <CardBody>
                        <Image className='image1'
                            alt='Formal shoes'
                            borderRadius='lg'
                            src={productImage4}
                        />
                        <Stack mt='6' spacing='3'>
                            <Heading size='md'>Oxford Formal Shoes</Heading>
                            <Text>
                                Handcrafted Oxford shoes made from genuine leather with classic brogue detailing. Features cushioned insoles 
                                and durable rubber outsoles for all-day comfort and style.
                            </Text>
                            <Button colorScheme='blue' size='sm' mt={4}>
                                View Details
                            </Button>
                        </Stack>
                    </CardBody>
                </Card>
                <Card maxW='sm' className='card1'>
                    <CardBody>
                        <Image className='image1'
                            alt="Women's formal wear"
                            borderRadius='lg'
                            src={productImage5}
                        />
                        <Stack mt='6' spacing='3'>
                            <Heading size='md'>Elegant Women&apos;s Formal</Heading>
                            <Text>
                                Sophisticated formal dress designed for the modern professional woman. Features premium fabric, 
                                tailored silhouette, and elegant detailing for professional settings.
                            </Text>
                            <Button colorScheme='blue' size='sm' mt={4}>
                                View Details
                            </Button>
                        </Stack>
                    </CardBody>
                </Card>
                <Card maxW='sm' className='card1'>
                    <CardBody>
                        <Image className='image1'
                            alt='Premium casual wear'
                            borderRadius='lg'
                            src={productImage6}
                        />
                        <Stack mt='6' spacing='3'>
                            <Heading size='md'>Premium Casual Collection</Heading>
                            <Text>
                                Smart casual wear that combines comfort with style. Perfect for weekend outings 
                                and informal business meetings with contemporary designs.
                            </Text>
                            <Button colorScheme='blue' size='sm' mt={4}>
                                View Details
                            </Button>
                        </Stack>
                    </CardBody>
                </Card>
            </div>
            <Footer />
        </div>
    )
}

export default Home