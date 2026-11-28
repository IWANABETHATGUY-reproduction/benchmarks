import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1531 } from '../c15/c1531';
import { Component1532 } from '../c15/c1532';
import { Component1533 } from '../c15/c1533';

interface Item510<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode510 { Compact, Expanded, Hidden }

export interface Component510Props extends BaseProps {
  label?: string;
  initialMode?: Mode510;
  children?: ReactNode;
}

function computeItems510(seed: number, size: number): Item510[] {
  const items: Item510[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 48) % 997 });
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

export function Component510({ id, depth, className, onSelect, label = 'Component 510', initialMode = Mode510.Compact }: Component510Props) {
  const [mode, setMode] = useState<Mode510>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems510(48, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode510.Compact ? Mode510.Expanded : Mode510.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode510.Hidden) return null;

  return (
    <section className={classNames('component-510', className, mode === Mode510.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode510.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1531 id={id + '-1531'} depth={depth + 1} onSelect={onSelect} />
        <Component1532 id={id + '-1532'} depth={depth + 1} onSelect={onSelect} />
        <Component1533 id={id + '-1533'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
