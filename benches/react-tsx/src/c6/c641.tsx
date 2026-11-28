import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1924 } from '../c19/c1924';
import { Component1925 } from '../c19/c1925';
import { Component1926 } from '../c19/c1926';

interface Item641<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode641 { Compact, Expanded, Hidden }

export interface Component641Props extends BaseProps {
  label?: string;
  initialMode?: Mode641;
  children?: ReactNode;
}

function computeItems641(seed: number, size: number): Item641[] {
  const items: Item641[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 497) % 997 });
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

export function Component641({ id, depth, className, onSelect, label = 'Component 641', initialMode = Mode641.Compact }: Component641Props) {
  const [mode, setMode] = useState<Mode641>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems641(497, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode641.Compact ? Mode641.Expanded : Mode641.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode641.Hidden) return null;

  return (
    <section className={classNames('component-641', className, mode === Mode641.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode641.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1924 id={id + '-1924'} depth={depth + 1} onSelect={onSelect} />
        <Component1925 id={id + '-1925'} depth={depth + 1} onSelect={onSelect} />
        <Component1926 id={id + '-1926'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
