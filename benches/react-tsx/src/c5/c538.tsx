import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1615 } from '../c16/c1615';
import { Component1616 } from '../c16/c1616';
import { Component1617 } from '../c16/c1617';

interface Item538<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode538 { Compact, Expanded, Hidden }

export interface Component538Props extends BaseProps {
  label?: string;
  initialMode?: Mode538;
  children?: ReactNode;
}

function computeItems538(seed: number, size: number): Item538[] {
  const items: Item538[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 190) % 997 });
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

export function Component538({ id, depth, className, onSelect, label = 'Component 538', initialMode = Mode538.Compact }: Component538Props) {
  const [mode, setMode] = useState<Mode538>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems538(190, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode538.Compact ? Mode538.Expanded : Mode538.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode538.Hidden) return null;

  return (
    <section className={classNames('component-538', className, mode === Mode538.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode538.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1615 id={id + '-1615'} depth={depth + 1} onSelect={onSelect} />
        <Component1616 id={id + '-1616'} depth={depth + 1} onSelect={onSelect} />
        <Component1617 id={id + '-1617'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
