import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4630 } from '../c46/c4630';
import { Component4631 } from '../c46/c4631';
import { Component4632 } from '../c46/c4632';

interface Item1543<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1543 { Compact, Expanded, Hidden }

export interface Component1543Props extends BaseProps {
  label?: string;
  initialMode?: Mode1543;
  children?: ReactNode;
}

function computeItems1543(seed: number, size: number): Item1543[] {
  const items: Item1543[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 841) % 997 });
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

export function Component1543({ id, depth, className, onSelect, label = 'Component 1543', initialMode = Mode1543.Compact }: Component1543Props) {
  const [mode, setMode] = useState<Mode1543>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1543(841, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1543.Compact ? Mode1543.Expanded : Mode1543.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1543.Hidden) return null;

  return (
    <section className={classNames('component-1543', className, mode === Mode1543.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1543.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4630 id={id + '-4630'} depth={depth + 1} onSelect={onSelect} />
        <Component4631 id={id + '-4631'} depth={depth + 1} onSelect={onSelect} />
        <Component4632 id={id + '-4632'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
