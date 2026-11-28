import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1822 } from '../c18/c1822';
import { Component1823 } from '../c18/c1823';
import { Component1824 } from '../c18/c1824';

interface Item607<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode607 { Compact, Expanded, Hidden }

export interface Component607Props extends BaseProps {
  label?: string;
  initialMode?: Mode607;
  children?: ReactNode;
}

function computeItems607(seed: number, size: number): Item607[] {
  const items: Item607[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 445) % 997 });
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

export function Component607({ id, depth, className, onSelect, label = 'Component 607', initialMode = Mode607.Compact }: Component607Props) {
  const [mode, setMode] = useState<Mode607>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems607(445, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode607.Compact ? Mode607.Expanded : Mode607.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode607.Hidden) return null;

  return (
    <section className={classNames('component-607', className, mode === Mode607.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode607.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1822 id={id + '-1822'} depth={depth + 1} onSelect={onSelect} />
        <Component1823 id={id + '-1823'} depth={depth + 1} onSelect={onSelect} />
        <Component1824 id={id + '-1824'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
