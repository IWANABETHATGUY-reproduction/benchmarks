import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4684 } from '../c46/c4684';
import { Component4685 } from '../c46/c4685';
import { Component4686 } from '../c46/c4686';

interface Item1561<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1561 { Compact, Expanded, Hidden }

export interface Component1561Props extends BaseProps {
  label?: string;
  initialMode?: Mode1561;
  children?: ReactNode;
}

function computeItems1561(seed: number, size: number): Item1561[] {
  const items: Item1561[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 257) % 997 });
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

export function Component1561({ id, depth, className, onSelect, label = 'Component 1561', initialMode = Mode1561.Compact }: Component1561Props) {
  const [mode, setMode] = useState<Mode1561>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1561(257, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1561.Compact ? Mode1561.Expanded : Mode1561.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1561.Hidden) return null;

  return (
    <section className={classNames('component-1561', className, mode === Mode1561.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1561.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4684 id={id + '-4684'} depth={depth + 1} onSelect={onSelect} />
        <Component4685 id={id + '-4685'} depth={depth + 1} onSelect={onSelect} />
        <Component4686 id={id + '-4686'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
