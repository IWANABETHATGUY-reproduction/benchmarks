import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component385 } from '../c3/c385';
import { Component386 } from '../c3/c386';
import { Component387 } from '../c3/c387';

interface Item128<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode128 { Compact, Expanded, Hidden }

export interface Component128Props extends BaseProps {
  label?: string;
  initialMode?: Mode128;
  children?: ReactNode;
}

function computeItems128(seed: number, size: number): Item128[] {
  const items: Item128[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 884) % 997 });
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

export function Component128({ id, depth, className, onSelect, label = 'Component 128', initialMode = Mode128.Compact }: Component128Props) {
  const [mode, setMode] = useState<Mode128>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems128(884, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode128.Compact ? Mode128.Expanded : Mode128.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode128.Hidden) return null;

  return (
    <section className={classNames('component-128', className, mode === Mode128.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode128.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component385 id={id + '-385'} depth={depth + 1} onSelect={onSelect} />
        <Component386 id={id + '-386'} depth={depth + 1} onSelect={onSelect} />
        <Component387 id={id + '-387'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
