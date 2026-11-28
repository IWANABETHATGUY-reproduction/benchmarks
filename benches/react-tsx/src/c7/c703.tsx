import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2110 } from '../c21/c2110';
import { Component2111 } from '../c21/c2111';
import { Component2112 } from '../c21/c2112';

interface Item703<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode703 { Compact, Expanded, Hidden }

export interface Component703Props extends BaseProps {
  label?: string;
  initialMode?: Mode703;
  children?: ReactNode;
}

function computeItems703(seed: number, size: number): Item703[] {
  const items: Item703[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 41) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component703({ id, depth, className, onSelect, label = 'Component 703', initialMode = Mode703.Compact }: Component703Props) {
  const [mode, setMode] = useState<Mode703>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems703(41, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode703.Compact ? Mode703.Expanded : Mode703.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode703.Hidden) return null;

  return (
    <section className={classNames('component-703', className, mode === Mode703.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode703.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2110 id={id + '-2110'} depth={depth + 1} onSelect={onSelect} />
        <Component2111 id={id + '-2111'} depth={depth + 1} onSelect={onSelect} />
        <Component2112 id={id + '-2112'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
