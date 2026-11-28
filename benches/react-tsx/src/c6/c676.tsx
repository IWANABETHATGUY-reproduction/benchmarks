import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2029 } from '../c20/c2029';
import { Component2030 } from '../c20/c2030';
import { Component2031 } from '../c20/c2031';

interface Item676<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode676 { Compact, Expanded, Hidden }

export interface Component676Props extends BaseProps {
  label?: string;
  initialMode?: Mode676;
  children?: ReactNode;
}

function computeItems676(seed: number, size: number): Item676[] {
  const items: Item676[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 179) % 997 });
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

export function Component676({ id, depth, className, onSelect, label = 'Component 676', initialMode = Mode676.Compact }: Component676Props) {
  const [mode, setMode] = useState<Mode676>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems676(179, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode676.Compact ? Mode676.Expanded : Mode676.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode676.Hidden) return null;

  return (
    <section className={classNames('component-676', className, mode === Mode676.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode676.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2029 id={id + '-2029'} depth={depth + 1} onSelect={onSelect} />
        <Component2030 id={id + '-2030'} depth={depth + 1} onSelect={onSelect} />
        <Component2031 id={id + '-2031'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
