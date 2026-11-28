import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4924 } from '../c49/c4924';
import { Component4925 } from '../c49/c4925';
import { Component4926 } from '../c49/c4926';

interface Item1641<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1641 { Compact, Expanded, Hidden }

export interface Component1641Props extends BaseProps {
  label?: string;
  initialMode?: Mode1641;
  children?: ReactNode;
}

function computeItems1641(seed: number, size: number): Item1641[] {
  const items: Item1641[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 5) % 997 });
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

export function Component1641({ id, depth, className, onSelect, label = 'Component 1641', initialMode = Mode1641.Compact }: Component1641Props) {
  const [mode, setMode] = useState<Mode1641>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1641(5, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1641.Compact ? Mode1641.Expanded : Mode1641.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1641.Hidden) return null;

  return (
    <section className={classNames('component-1641', className, mode === Mode1641.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1641.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4924 id={id + '-4924'} depth={depth + 1} onSelect={onSelect} />
        <Component4925 id={id + '-4925'} depth={depth + 1} onSelect={onSelect} />
        <Component4926 id={id + '-4926'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
