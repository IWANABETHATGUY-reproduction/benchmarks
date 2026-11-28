import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1759 } from '../c17/c1759';
import { Component1760 } from '../c17/c1760';
import { Component1761 } from '../c17/c1761';

interface Item586<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode586 { Compact, Expanded, Hidden }

export interface Component586Props extends BaseProps {
  label?: string;
  initialMode?: Mode586;
  children?: ReactNode;
}

function computeItems586(seed: number, size: number): Item586[] {
  const items: Item586[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 58) % 997 });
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

export function Component586({ id, depth, className, onSelect, label = 'Component 586', initialMode = Mode586.Compact }: Component586Props) {
  const [mode, setMode] = useState<Mode586>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems586(58, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode586.Compact ? Mode586.Expanded : Mode586.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode586.Hidden) return null;

  return (
    <section className={classNames('component-586', className, mode === Mode586.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode586.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1759 id={id + '-1759'} depth={depth + 1} onSelect={onSelect} />
        <Component1760 id={id + '-1760'} depth={depth + 1} onSelect={onSelect} />
        <Component1761 id={id + '-1761'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
