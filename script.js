document.addEventListener('DOMContentLoaded', () => {
    const marketRateInput = document.getElementById('market-rate');
    const inputGold = document.getElementById('input-gold');
    const inputP = document.getElementById('input-p');
    const inputWc = document.getElementById('input-wc');
    const inputTwd = document.getElementById('input-twd');
    const goldConverter = document.getElementById('gold-converter');

    // Constants for fixed ratios
    const WC_TO_P = 3000 / 400; // 7.5 P per WC
    const TWD_TO_P = 3000 / 60;  // 50 P per TWD

    /**
     * Formatting Gold Display to handle "億"
     * @param {number} goldVal 
     */
    function updateGoldDisplay(goldVal) {
        if (goldVal >= 10000) {
            const yi = Math.floor(goldVal / 10000);
            const wan = Math.round(goldVal % 10000);
            goldConverter.textContent = wan > 0 ? `約 ${yi} 億 ${wan} 萬` : `約 ${yi} 億`;
        } else {
            goldConverter.textContent = '';
        }
    }

    /**
     * Calculate all values based on a base amount of Maple Points (P)
     * @param {number} baseP 
     * @param {string} sourceId - ID of the input that triggered the update
     */
    function updateAll(baseP, sourceId) {
        const marketRate = parseFloat(marketRateInput.value) || 14000;
        const goldToP = marketRate / 1000;

        // Update P
        if (sourceId !== 'input-p') {
            inputP.value = Math.round(baseP);
        }

        // Update Gold (1000W units)
        if (sourceId !== 'input-gold') {
            const goldVal = baseP / goldToP;
            inputGold.value = goldVal % 1 === 0 ? goldVal : parseFloat(goldVal.toFixed(2));
            updateGoldDisplay(goldVal);
        } else {
            // Even if it's the source, we update the "億" display
            updateGoldDisplay(parseFloat(inputGold.value) || 0);
        }

        // Update WC
        if (sourceId !== 'input-wc') {
            const wcVal = baseP / WC_TO_P;
            inputWc.value = Math.round(wcVal);
        }

        // Update TWD
        if (sourceId !== 'input-twd') {
            const twdVal = baseP / TWD_TO_P;
            inputTwd.value = Math.round(twdVal);
        }
    }

    // Input Event Listeners
    inputGold.addEventListener('input', () => {
        const marketRate = parseFloat(marketRateInput.value) || 14000;
        const goldToP = marketRate / 1000;
        const val = parseFloat(inputGold.value) || 0;
        updateAll(val * goldToP, 'input-gold');
    });

    inputP.addEventListener('input', () => {
        const val = parseFloat(inputP.value) || 0;
        updateAll(val, 'input-p');
    });

    inputWc.addEventListener('input', () => {
        const val = parseFloat(inputWc.value) || 0;
        updateAll(val * WC_TO_P, 'input-wc');
    });

    inputTwd.addEventListener('input', () => {
        const val = parseFloat(inputTwd.value) || 0;
        updateAll(val * TWD_TO_P, 'input-twd');
    });

    marketRateInput.addEventListener('input', () => {
        const marketRate = parseFloat(marketRateInput.value) || 14000;
        const goldToP = marketRate / 1000;
        const val = parseFloat(inputGold.value) || 0;
        updateAll(val * goldToP, 'input-gold');
    });

    // Initial Calculation
    const initialMarketRate = parseFloat(marketRateInput.value) || 14000;
    const initialGold = parseFloat(inputGold.value) || 1000;
    updateAll(initialGold * (initialMarketRate / 1000), 'input-gold');
});
