# phase-53/02b — More coefficients for voices

The owner: check whether more coefficients make voices closer to the original, and decide by that.

## Do
- Sweep kMax/relDb with the noise level every frame against fresh Piper voices (SNR, segmental SNR, band error, the share of 0–4 kHz energy left to noise fill); pick the point past which the gain flattens; voice tracks use it unless the scene asks for audio=small; gallery re-voiced; spec, bench and README numbers.

## Out of scope
Other track kinds.
