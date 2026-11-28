import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4399 } from '../c43/c4399';
import { Component4400 } from '../c44/c4400';
import { Component4401 } from '../c44/c4401';

interface Item1466<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1466 { Compact, Expanded, Hidden }

export interface Component1466Props extends BaseProps {
  label?: string;
  initialMode?: Mode1466;
  children?: ReactNode;
}

function computeItems1466(seed: number, size: number): Item1466[] {
  const items: Item1466[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 651) % 997 });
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

export function Component1466({ id, depth, className, onSelect, label = 'Component 1466', initialMode = Mode1466.Compact }: Component1466Props) {
  const [mode, setMode] = useState<Mode1466>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1466(651, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1466.Compact ? Mode1466.Expanded : Mode1466.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1466.Hidden) return null;

  return (
    <section className={classNames('component-1466', className, mode === Mode1466.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1466.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4399 id={id + '-4399'} depth={depth + 1} onSelect={onSelect} />
        <Component4400 id={id + '-4400'} depth={depth + 1} onSelect={onSelect} />
        <Component4401 id={id + '-4401'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
