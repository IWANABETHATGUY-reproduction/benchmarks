import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2209 } from '../c22/c2209';
import { Component2210 } from '../c22/c2210';
import { Component2211 } from '../c22/c2211';

interface Item736<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode736 { Compact, Expanded, Hidden }

export interface Component736Props extends BaseProps {
  label?: string;
  initialMode?: Mode736;
  children?: ReactNode;
}

function computeItems736(seed: number, size: number): Item736[] {
  const items: Item736[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 702) % 997 });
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

export function Component736({ id, depth, className, onSelect, label = 'Component 736', initialMode = Mode736.Compact }: Component736Props) {
  const [mode, setMode] = useState<Mode736>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems736(702, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode736.Compact ? Mode736.Expanded : Mode736.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode736.Hidden) return null;

  return (
    <section className={classNames('component-736', className, mode === Mode736.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode736.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2209 id={id + '-2209'} depth={depth + 1} onSelect={onSelect} />
        <Component2210 id={id + '-2210'} depth={depth + 1} onSelect={onSelect} />
        <Component2211 id={id + '-2211'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
