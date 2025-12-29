import type { SetStateAction } from "react"
import { Button } from "../ui/button"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "../ui/drawer"
import { Input } from "../ui/input"
import { Label } from "../ui/label"


type Props = {
    setSymbol: SetStateAction<any>
    setBuyPrice: SetStateAction<any>
    setQty: SetStateAction<any>
    symbol: string
    buyPrice: string
    qty: string
    handleAdd:()=>void
}


const AddStock = ({ setSymbol, setBuyPrice, setQty, qty, buyPrice, symbol ,handleAdd}: Props) => {
    return (
        <Drawer direction="right" >
            <DrawerTrigger>
                {/* <Button> */}
                    Add Stock
                {/* </Button> */}
            </DrawerTrigger>
            <DrawerContent>
                <DrawerHeader>
                    <DrawerTitle>Add Stock</DrawerTitle>

                </DrawerHeader>

                <div className="p-4 flex flex-col gap-4">
                    <div>
                        <Label>Symbol</Label>
                        <Input
                            placeholder="INFY / BTC"
                            value={symbol}
                            onChange={(e) => setSymbol(e.target.value)}
                        />
                    </div>

                    <div>
                        <Label>Buy Price</Label>
                        <Input
                            type="number"
                            value={buyPrice}
                            onChange={(e) => setBuyPrice(e.target.value)}
                            placeholder="Enter Price"
                        />
                    </div>

                    <div>
                        <Label>Quantity</Label>
                        <Input
                            type="number"
                            value={qty}
                            onChange={(e) => setQty(e.target.value)}
                            placeholder="Enter Quantity"
                        />
                    </div>
                </div>
                <DrawerFooter>
                    <Button onClick={handleAdd} >Submit</Button>
                    <DrawerClose>
                        <Button variant="outline">Cancel</Button>
                    </DrawerClose>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    )
}

export default AddStock